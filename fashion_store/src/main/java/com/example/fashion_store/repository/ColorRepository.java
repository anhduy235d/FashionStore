package com.example.fashion_store.repository;

import com.example.fashion_store.entity.Color;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ColorRepository extends JpaRepository<Color, Integer> {
    Optional<Color> findByNameIgnoreCase(String name);
    boolean existsByNameIgnoreCase(String name);
}
