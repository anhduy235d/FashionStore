package com.example.fashion_store.service.admin;

import com.example.fashion_store.dto.admin.product.AdminVariantResponse;
import com.example.fashion_store.dto.admin.product.AdminVariantUpdateRequest;

import java.util.List;

public interface AdminVariantService {
    List<AdminVariantResponse> listByProduct(Integer productId);
    AdminVariantResponse update(Integer variantId, AdminVariantUpdateRequest request);
}
