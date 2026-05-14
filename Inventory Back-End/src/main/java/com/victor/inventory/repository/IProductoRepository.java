package com.victor.inventory.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.victor.inventory.model.Producto;

@Repository
public interface IProductoRepository extends JpaRepository<Producto, Integer> {
    List<Producto> findByEstatus(Boolean estatus);
}