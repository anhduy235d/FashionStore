package com.example.fashion_store.repository;

import com.example.fashion_store.entity.Cart;
import com.example.fashion_store.entity.KhachHang;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CartRepository extends JpaRepository<Cart, Integer> {

    @EntityGraph(attributePaths = {
            "items",
            "items.productVariant",
            "items.productVariant.product",
            "items.productVariant.color",
            "items.productVariant.size",
            "items.productVariant.productColor"
    })
    Optional<Cart> findByCustomer(KhachHang customer);
}
