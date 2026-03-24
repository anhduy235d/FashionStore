package com.example.fashion_store.repository;

import com.example.fashion_store.entity.Size;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface SizeRepository extends JpaRepository<Size, Integer> {
    Optional<Size> findByNameIgnoreCase(String name);
    boolean existsByNameIgnoreCase(String name);
}
