package com.example.fashion_store.controller;

import com.example.fashion_store.dto.category.CategoryResponse;
import com.example.fashion_store.entity.Category;
import com.example.fashion_store.repository.CategoryRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/categories")
@CrossOrigin
public class CategoryController {

    private final CategoryRepository categoryRepository;

    public CategoryController(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @GetMapping
    public ResponseEntity<List<CategoryResponse>> getAll() {
        List<Category> entities = categoryRepository.findAll();
        List<CategoryResponse> result = entities.stream().map(c -> {
            CategoryResponse dto = new CategoryResponse();
            dto.setId(c.getId());
            dto.setName(c.getName());
            dto.setGender(c.getGender());
            return dto;
        }).collect(Collectors.toList());

        return ResponseEntity.ok(result);
    }
}
