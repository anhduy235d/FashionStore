package com.example.fashion_store.dto.cart;

import java.util.ArrayList;
import java.util.List;

public class CartResponse {
    private List<CartItemResponse> items = new ArrayList<>();
    private int totalQuantity;
    private double totalAmount;

    public List<CartItemResponse> getItems() { return items; }
    public void setItems(List<CartItemResponse> items) { this.items = items; }

    public int getTotalQuantity() { return totalQuantity; }
    public void setTotalQuantity(int totalQuantity) { this.totalQuantity = totalQuantity; }

    public double getTotalAmount() { return totalAmount; }
    public void setTotalAmount(double totalAmount) { this.totalAmount = totalAmount; }
}
