package com.victor.inventory.dto;

import java.time.LocalDateTime;

import lombok.Data;

@Data
public class HistorialDTO {
    private Integer idHistorial;
    private String tipo;
    private LocalDateTime fecha;
    private Integer cantidad;
    private String nombreProducto;
    private String nombreUsuario;
}