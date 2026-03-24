package com.example.fashion_store.service.admin;

import com.example.fashion_store.dto.admin.category.AdminCategoryRequest;
import com.example.fashion_store.dto.admin.category.AdminCategoryResponse;

import java.util.List;

public interface AdminCategoryService {

    List<AdminCategoryResponse> getAll(String gender);

    AdminCategoryResponse create(AdminCategoryRequest request);

    AdminCategoryResponse update(Integer id, AdminCategoryRequest request);

    void delete(Integer id);

}
