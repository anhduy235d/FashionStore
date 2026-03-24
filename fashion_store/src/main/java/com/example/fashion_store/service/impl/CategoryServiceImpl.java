package com.example.fashion_store.service.impl;

import com.example.fashion_store.dto.category.CategoryResponse;
import com.example.fashion_store.entity.Category;
import com.example.fashion_store.repository.CategoryRepository;
import com.example.fashion_store.service.CategoryService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryServiceImpl(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @Override
    public List<CategoryResponse> getAll() {
        List<Category> list = categoryRepository.findAll();
        return list.stream().map(this::toDto).collect(Collectors.toList());
    }

    private CategoryResponse toDto(Category c) {
        CategoryResponse dto = new CategoryResponse();
        dto.setId(c.getId());
        dto.setName(c.getName());
        dto.setGender(c.getGender());
        return dto;
    }
}
