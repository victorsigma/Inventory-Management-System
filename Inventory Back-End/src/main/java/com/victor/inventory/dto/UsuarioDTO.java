package com.victor.inventory.dto;

import lombok.Data;

@Data
public class UsuarioDTO {
    private Integer idUsuario;
    private String nombre;
    private String password;
    private String correo;
    private Boolean estatus;
    private Integer idRol;
}