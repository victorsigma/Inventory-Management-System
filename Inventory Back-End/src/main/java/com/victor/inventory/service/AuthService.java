package com.victor.inventory.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.victor.inventory.dto.LoginRequestDTO;
import com.victor.inventory.dto.LoginResponseDTO;
import com.victor.inventory.dto.UsuarioDTO;
import com.victor.inventory.exception.BusinessException;
import com.victor.inventory.model.Rol;
import com.victor.inventory.model.Usuario;
import com.victor.inventory.repository.IRolRepository;
import com.victor.inventory.repository.IUsuarioRepository;

import jakarta.persistence.EntityNotFoundException;

@Service
public class AuthService {
    @Autowired
    IUsuarioRepository usuarioRepository;

    @Autowired
    IRolRepository rolRepository;

    @Autowired
    JwtService jwtService;

    @Autowired
    PasswordEncoder passwordEncoder;

    public LoginResponseDTO login(LoginRequestDTO dto) {
        Usuario user = usuarioRepository.findByCorreo(dto.getCorreo())
            .orElseThrow(() -> new EntityNotFoundException("Usuario no encontrado"));
        
        if (!passwordEncoder.matches(dto.getPassword(), user.getPassword()))
            throw new BusinessException("Contraseña incorrecta");

        LoginResponseDTO respuesta = new LoginResponseDTO();

        respuesta.setToken(jwtService.generateToken(user));
        respuesta.setNombre(user.getNombre());
        respuesta.setRol(user.getRol().getNombre());
        return respuesta;
    }

    public UsuarioDTO registro(UsuarioDTO dto) {
        Rol rol = rolRepository.findById(dto.getIdRol())
            .orElseThrow(() -> new EntityNotFoundException("Rol no encontrado"));

        Usuario usuario = new Usuario();
        usuario.setNombre(dto.getNombre());
        usuario.setCorreo(dto.getCorreo());
        usuario.setPassword(passwordEncoder.encode(dto.getPassword()));
        usuario.setEstatus(true);
        usuario.setRol(rol);
        Usuario guardado = usuarioRepository.save(usuario);

        UsuarioDTO respuesta = new UsuarioDTO();
        respuesta.setIdUsuario(guardado.getIdUsuario());
        respuesta.setNombre(guardado.getNombre());
        respuesta.setCorreo(guardado.getCorreo());
        respuesta.setEstatus(guardado.getEstatus());
        respuesta.setIdRol(usuario.getRol().getIdRol());
        return respuesta;
    }
}