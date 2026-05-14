package com.victor.inventory.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.victor.inventory.dto.HistorialDTO;
import com.victor.inventory.model.Historial;
import com.victor.inventory.model.Producto;
import com.victor.inventory.model.Usuario;
import com.victor.inventory.repository.IHistorialRepository;

@Service
public class HistorialService {
    @Autowired
    IHistorialRepository historialRepository;

    public void registrar(Producto producto, Usuario usuario, int cantidad, String tipo) {
        Historial historial = new Historial();
        historial.setProducto(producto);
        historial.setUsuario(usuario);
        historial.setCantidad(cantidad);
        historial.setFecha(LocalDateTime.now());
        historial.setTipo(tipo);

        historialRepository.save(historial);
    }

    public List<HistorialDTO> getAll() {
        return historialRepository.findAll()
                .stream().map(this::mapToDTO).toList();
    }

    public List<HistorialDTO> getByTipo(String tipo) {
        System.out.println(tipo);
        return historialRepository.findByTipo(tipo)
                .stream().map(this::mapToDTO).toList();
    }

    private HistorialDTO mapToDTO(Historial historial) {
        HistorialDTO dto = new HistorialDTO();
        dto.setIdHistorial(historial.getIdHistorial());
        dto.setTipo(historial.getTipo());
        dto.setCantidad(historial.getCantidad());
        dto.setFecha(historial.getFecha());
        dto.setNombreProducto(historial.getProducto().getNombre());
        dto.setNombreUsuario(historial.getUsuario().getNombre());
        return dto;
    }
}