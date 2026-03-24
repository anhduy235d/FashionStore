package com.example.fashion_store.service.admin;

import com.example.fashion_store.dto.admin.product.AdminVariantRequest;
import com.example.fashion_store.dto.admin.product.AdminVariantResponse;

import java.util.List;

public interface AdminProductVariantService {
    List<AdminVariantResponse> listByProduct(Integer productId);

    AdminVariantResponse create(Integer productId, AdminVariantRequest req);

    AdminVariantResponse update(Integer productId, Integer variantId, AdminVariantRequest req);

    void delete(Integer productId, Integer variantId);
}
