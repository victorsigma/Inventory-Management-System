package com.victor.inventory.dto;

import lombok.Data;

@Data
public class LoginResponseDTO {
    private String token;
    private String nombre;
    private String rol;
}