package com.example.fashion_store.service;

import com.example.fashion_store.dto.cart.AddToCartRequest;
import com.example.fashion_store.dto.cart.CartResponse;
import com.example.fashion_store.dto.cart.UpdateCartQuantityRequest;

public interface CartService {
    CartResponse getMyCart();
    CartResponse addItem(AddToCartRequest request);
    CartResponse updateQuantity(UpdateCartQuantityRequest request);
    CartResponse clearCart();
    CartResponse removeItem(Integer itemId);
}
