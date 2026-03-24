package com.example.fashion_store.repository;

import com.example.fashion_store.entity.ProductColor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ProductColorRepository extends JpaRepository<ProductColor, Integer> {
    Optional<ProductColor> findByProduct_IdAndColor_Id(Integer productId, Integer colorId);
    void deleteByProduct_Id(Integer productId);
}
