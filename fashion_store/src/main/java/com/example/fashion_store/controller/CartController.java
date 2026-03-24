package com.example.fashion_store.controller;

import com.example.fashion_store.dto.cart.AddToCartRequest;
import com.example.fashion_store.dto.cart.CartResponse;
import com.example.fashion_store.dto.cart.UpdateCartQuantityRequest;
import com.example.fashion_store.service.CartService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    public CartResponse getMyCart() {
        return cartService.getMyCart();
    }

    @PostMapping("/add")
    public CartResponse add(@RequestBody AddToCartRequest request) {
        return cartService.addItem(request);
    }

    @PutMapping("/update-qty")
    public CartResponse updateQty(@RequestBody UpdateCartQuantityRequest request) {
        return cartService.updateQuantity(request);
    }

    @DeleteMapping("/clear")
    public ResponseEntity<CartResponse> clear() {
        return ResponseEntity.ok(cartService.clearCart());
    }

    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<CartResponse> removeItem(@PathVariable Integer itemId) {
        return ResponseEntity.ok(cartService.removeItem(itemId));
    }
}
