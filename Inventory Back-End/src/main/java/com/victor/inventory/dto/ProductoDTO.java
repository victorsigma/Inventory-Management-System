package com.victor.inventory.dto;

import lombok.Data;

@Data
public class ProductoDTO {
    private Integer idProducto;
    private String nombre;
    private Integer cantidad;
    private Boolean estatus;
}