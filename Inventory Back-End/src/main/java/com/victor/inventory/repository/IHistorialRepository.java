package com.victor.inventory.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.victor.inventory.model.Historial;

@Repository
public interface IHistorialRepository extends JpaRepository<Historial, Integer> {
    List<Historial> findByTipo(String tipo);
}