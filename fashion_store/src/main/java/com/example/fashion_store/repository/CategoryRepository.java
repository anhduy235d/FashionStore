package com.example.fashion_store.repository;

import com.example.fashion_store.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;


import java.util.Locale;
import java.util.Optional;

public interface CategoryRepository extends JpaRepository<Category, Integer> {

    Optional<Category> findByNameAndGender(String name, String gender);
    boolean existsByNameAndGender(String name, String gender);


}