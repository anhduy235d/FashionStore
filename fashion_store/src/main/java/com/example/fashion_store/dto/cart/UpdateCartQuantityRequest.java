package com.example.fashion_store.dto.cart;

public class UpdateCartQuantityRequest {
    private Integer variantId;
    private int quantity;

    public Integer getVariantId() { return variantId; }
    public void setVariantId(Integer variantId) { this.variantId = variantId; }

    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }
}
