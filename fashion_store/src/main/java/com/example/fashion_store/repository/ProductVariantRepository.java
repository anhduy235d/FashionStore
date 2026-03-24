package com.example.fashion_store.repository;

import com.example.fashion_store.entity.ProductVariant;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductVariantRepository extends JpaRepository<ProductVariant, Integer> {

    List<ProductVariant> findByProduct_Id(Integer productId);

    List<ProductVariant> findByProduct_IdOrderByIdAsc(Integer productId);

    void deleteByProduct_Id(Integer productId);
}
