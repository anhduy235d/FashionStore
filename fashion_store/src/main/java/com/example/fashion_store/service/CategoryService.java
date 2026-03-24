package com.example.fashion_store.service;

import com.example.fashion_store.dto.category.CategoryResponse;

import java.util.List;

public interface CategoryService {
    List<CategoryResponse> getAll();
}
