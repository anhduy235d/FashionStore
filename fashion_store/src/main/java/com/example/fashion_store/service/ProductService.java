package com.example.fashion_store.service;

import com.example.fashion_store.dto.product.ProductDetailResponse;

import java.util.List;

public interface ProductService {

    List<ProductDetailResponse> searchProducts(String keyword,
                                               Integer categoryId,
                                               String gender);

    ProductDetailResponse getProductById(Integer productId);
}
