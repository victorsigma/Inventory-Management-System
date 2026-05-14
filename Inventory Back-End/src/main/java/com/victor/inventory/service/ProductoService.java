package com.victor.inventory.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.victor.inventory.dto.MovimientoRequestDTO;
import com.victor.inventory.dto.ProductoDTO;
import com.victor.inventory.dto.ProductoRequestDTO;
import com.victor.inventory.exception.BusinessException;
import com.victor.inventory.model.Producto;
import com.victor.inventory.model.Usuario;
import com.victor.inventory.repository.IProductoRepository;
import com.victor.inventory.repository.IUsuarioRepository;

import jakarta.persistence.EntityNotFoundException;

@Service
public class ProductoService {
    @Autowired
    IUsuarioRepository usuarioRepository;

    @Autowired
    IProductoRepository productoRepository;

    @Autowired
    HistorialService historialService;

    public List<ProductoDTO> getAll() {
        List<Producto> productos = productoRepository.findAll();

        return productos.stream().map(this::mapToDTO).toList();
    }

    public List<ProductoDTO> getAllActivos() {
        List<Producto> productos = productoRepository.findByEstatus(true);

        return productos.stream().map(this::mapToDTO).toList();
    }

    public List<ProductoDTO> getAllInactivos() {
        List<Producto> productos = productoRepository.findByEstatus(false);

        return productos.stream().map(this::mapToDTO).toList();
    }

    public List<ProductoDTO> getProductosPorEstatus(boolean estatus) {
        List<Producto> productos = productoRepository.findByEstatus(estatus);

        return productos.stream().map(this::mapToDTO).toList();
    }

    public ProductoDTO crear(ProductoRequestDTO dto) {
        Producto producto = new Producto();
        producto.setNombre(dto.getNombre());
        producto.setCantidad(0);
        producto.setEstatus(true);

        ProductoDTO respuesta = mapToDTO(productoRepository.save(producto));
        return respuesta;
    }

    public void entrada(MovimientoRequestDTO dto, String correoUsuario) {
        Usuario usuario = usuarioRepository.findByCorreo(correoUsuario)
                .orElseThrow(() -> new EntityNotFoundException("Usuario no encontrado"));

        Producto producto = productoRepository.findById(dto.getIdProducto())
                .orElseThrow(() -> new EntityNotFoundException("Producto no encontrado"));

        if (dto.getCantidad() <= 0)
            throw new BusinessException("La cantidad debe ser mayor a 0");

        producto.setCantidad(producto.getCantidad() + dto.getCantidad());
        productoRepository.save(producto);

        historialService.registrar(producto, usuario, dto.getCantidad(), "entrada");
    }

    public void salida(MovimientoRequestDTO dto, String correoUsuario) {
        Usuario usuario = usuarioRepository.findByCorreo(correoUsuario)
                .orElseThrow(() -> new EntityNotFoundException("Usuario no encontrado"));

        Producto producto = productoRepository.findById(dto.getIdProducto())
                .orElseThrow(() -> new EntityNotFoundException("Producto no encontrado"));

        if (!producto.getEstatus())
            throw new BusinessException("El producto está dado de baja");

        if (dto.getCantidad() > producto.getCantidad())
            throw new BusinessException("Cantidad insuficiente en inventario");

        historialService.registrar(producto, usuario, -dto.getCantidad(), "salida");

        producto.setCantidad(producto.getCantidad() - dto.getCantidad());
        productoRepository.save(producto);
    }

    public void cambiarEstatus(Integer idProducto) {
        Producto producto = productoRepository.findById(idProducto)
                .orElseThrow(() -> new EntityNotFoundException("Producto no encontrado"));

        producto.setEstatus(!producto.getEstatus());
        productoRepository.save(producto);
    }

    private ProductoDTO mapToDTO(Producto producto) {
        ProductoDTO dto = new ProductoDTO();
        dto.setIdProducto(producto.getIdProducto());
        dto.setNombre(producto.getNombre());
        dto.setCantidad(producto.getCantidad());
        dto.setEstatus(producto.getEstatus());
        return dto;
    }
}
