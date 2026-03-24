package com.example.fashion_store.service.admin;

import com.example.fashion_store.dto.admin.product.AdminProductCreateRequest;
import com.example.fashion_store.dto.admin.product.AdminProductResponse;
import com.example.fashion_store.dto.admin.product.AdminProductUpdateRequest;

import java.util.List;

public interface AdminProductService {
    List<AdminProductResponse> getAll();
    AdminProductResponse getById(Integer id);

    AdminProductResponse create(AdminProductCreateRequest request);
    AdminProductResponse update(Integer id, AdminProductUpdateRequest request);

    void delete(Integer id);
}
