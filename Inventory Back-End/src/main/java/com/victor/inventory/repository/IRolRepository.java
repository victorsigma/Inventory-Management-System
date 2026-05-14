package com.victor.inventory.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.victor.inventory.model.Rol;

@Repository
public interface IRolRepository extends JpaRepository<Rol, Integer> {
}