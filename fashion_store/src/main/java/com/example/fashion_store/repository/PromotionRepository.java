package com.example.fashion_store.repository;

import com.example.fashion_store.entity.Promotion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PromotionRepository extends JpaRepository<Promotion, Integer> {

    List<Promotion> findByDeletedFalseOrderByIdDesc();

    // validate theo ten_khuyen_mai (name)
    Optional<Promotion> findByNameIgnoreCaseAndDeletedFalse(String name);
}
