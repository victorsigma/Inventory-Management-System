package com.victor.inventory.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.victor.inventory.dto.MovimientoRequestDTO;
import com.victor.inventory.dto.ProductoDTO;
import com.victor.inventory.dto.ProductoRequestDTO;
import com.victor.inventory.service.ProductoService;

@RestController
@RequestMapping("/productos")
public class ProductoController {

    @Autowired
    private ProductoService productoService;

    // Ambos roles
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMINISTRADOR', 'ALMACENISTA')")
    public ResponseEntity<List<ProductoDTO>> getAll() {
        return ResponseEntity.ok(productoService.getAll());
    }

    @GetMapping("/activos")
    @PreAuthorize("hasAnyRole('ADMINISTRADOR', 'ALMACENISTA')")
    public ResponseEntity<List<ProductoDTO>> getAllActivos() {
        return ResponseEntity.ok(productoService.getAllActivos());
    }

    @GetMapping("/inactivos")
    @PreAuthorize("hasAnyRole('ADMINISTRADOR', 'ALMACENISTA')")
    public ResponseEntity<List<ProductoDTO>> getAllInactivos() {
        return ResponseEntity.ok(productoService.getAllInactivos());
    }

    // Solo Administrador
    @PostMapping
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<ProductoDTO> crear(@RequestBody ProductoRequestDTO dto) {
        return ResponseEntity.ok(productoService.crear(dto));
    }

    // Solo Administrador
    @PostMapping("/entrada")
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<Map<String, Object>> entrada(@RequestBody MovimientoRequestDTO dto, Authentication authentication) {
        productoService.entrada(dto, authentication.getName());
        return ResponseEntity.ok(Map.of("mensaje", "Entrada registrada exitosamente"));
    }


    @PostMapping("/salida")
    @PreAuthorize("hasRole('ALMACENISTA')")
    public ResponseEntity<Map<String, Object>> salida(@RequestBody MovimientoRequestDTO dto, Authentication authentication) {
        productoService.salida(dto, authentication.getName());
        return ResponseEntity.ok(Map.of("mensaje", "Salida registrada exitosamente"));
    }

    // Solo Administrador
    @PutMapping("/{id}/estatus")
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<Map<String, Object>> cambiarEstatus(@PathVariable Integer id) {
        productoService.cambiarEstatus(id);
        return ResponseEntity.ok(Map.of("mensaje", "Estatus del producto actualizado exitosamente"));
    }
}