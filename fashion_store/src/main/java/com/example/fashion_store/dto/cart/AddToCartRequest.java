package com.example.fashion_store.dto.cart;

public class AddToCartRequest {
    private Integer variantId;
    private Integer quantity;

    public Integer getVariantId() { return variantId; }
    public void setVariantId(Integer variantId) { this.variantId = variantId; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }
}
