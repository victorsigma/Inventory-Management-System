package com.victor.inventory.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.victor.inventory.dto.HistorialDTO;
import com.victor.inventory.service.HistorialService;

@RestController
@RequestMapping("/historial")
public class HistorialController {

    @Autowired
    private HistorialService historialService;

    @GetMapping
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<List<HistorialDTO>> getAll() {
        return ResponseEntity.ok(historialService.getAll());
    }

    @GetMapping("/filtro")
    @PreAuthorize("hasRole('ADMINISTRADOR')")
    public ResponseEntity<List<HistorialDTO>> getByTipo(@RequestParam String tipo) {
        return ResponseEntity.ok(historialService.getByTipo(tipo));
    }
}