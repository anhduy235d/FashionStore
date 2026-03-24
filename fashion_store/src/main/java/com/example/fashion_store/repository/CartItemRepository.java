package com.example.fashion_store.repository;

import com.example.fashion_store.entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CartItemRepository extends JpaRepository<CartItem, Integer> {
    Optional<CartItem> findByCartIdAndProductVariantId(Integer cartId, Integer variantId);

    void deleteByCartId(Integer cartId);
}
