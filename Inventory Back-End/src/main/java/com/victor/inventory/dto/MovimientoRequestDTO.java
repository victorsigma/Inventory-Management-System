package com.victor.inventory.dto;

import lombok.Data;

@Data
public class MovimientoRequestDTO {
    private Integer idProducto;
    private Integer cantidad;
}