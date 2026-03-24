package com.example.fashion_store.repository;

import com.example.fashion_store.entity.ProductReview;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductReviewRepository
        extends JpaRepository<ProductReview, Integer> {

    boolean existsByOrderItem_Id(Integer orderItemId);
    List<ProductReview> findByProduct_IdOrderByCreatedAtDesc(Integer productId);
}
