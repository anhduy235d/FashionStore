package com.example.fashion_store.repository;

import com.example.fashion_store.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Integer> {
    @Query("""
        SELECT COUNT(*)
        FROM Product p
        WHERE p.category.id = :categoryId
    """)
    long countByCategoryId(@Param("categoryId") Integer categoryId);
    @Query("""
        SELECT p FROM Product p 
        WHERE p.deleted = false 
          AND p.visible = true
          AND (:keyword IS NULL 
               OR :keyword = '' 
               OR LOWER(p.name) LIKE LOWER(CONCAT('%', :keyword, '%')) 
               OR LOWER(p.description) LIKE LOWER(CONCAT('%', :keyword, '%')))
          AND (:gender IS NULL 
               OR :gender = '' 
               OR LOWER(p.category.gender) = LOWER(:gender))
          AND (:categoryId IS NULL 
               OR p.category.id = :categoryId)
        """)
    List<Product> searchProducts(
            @Param("keyword") String keyword,
            @Param("gender") String gender,
            @Param("categoryId") Integer categoryId
    );


}
