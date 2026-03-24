package com.example.fashion_store.mapper;

import com.example.fashion_store.dto.cart.CartItemResponse;
import com.example.fashion_store.dto.cart.CartResponse;
import com.example.fashion_store.entity.Cart;
import com.example.fashion_store.entity.CartItem;
import com.example.fashion_store.entity.Product;
import com.example.fashion_store.entity.ProductVariant;

import java.util.ArrayList;
import java.util.List;

public class CartMapper {

    public static CartResponse toResponse(Cart cart) {
        CartResponse res = new CartResponse();
        if (cart == null || cart.getItems() == null) return res;

        int totalQty = 0;
        double totalAmount = 0;

        List<CartItemResponse> items = new ArrayList<>();

        for (CartItem ci : cart.getItems()) {
            ProductVariant v = ci.getProductVariant();
            Product p = (v != null ? v.getProduct() : null);

            CartItemResponse item = new CartItemResponse();
            item.setItemId(ci.getId());
            item.setVariantId(v != null ? v.getId() : null);
            item.setProductId(p != null ? p.getId() : null);
            item.setProductName(p != null ? p.getName() : null);

            String imageUrl = null;
            if (v != null && v.getProductColor() != null && v.getProductColor().getImageUrl() != null) {
                imageUrl = v.getProductColor().getImageUrl();
            } else if (v != null && v.getImageUrl() != null) {
                imageUrl = v.getImageUrl();
            } else if (p != null) {
                imageUrl = p.getImageUrl();
            }
            item.setImageUrl(imageUrl);

            item.setColorName(v != null && v.getColor() != null ? v.getColor().getName() : null);
            item.setSizeName(v != null && v.getSize() != null ? v.getSize().getName() : null);

            double unitPrice = (ci.getUnitPrice() == null ? 0.0 : ci.getUnitPrice());
            int qty = ci.getQuantity();
            double lineTotal = unitPrice * qty;

            item.setUnitPrice(unitPrice);
            item.setQuantity(qty);
            item.setLineTotal(lineTotal);

            items.add(item);

            totalQty += qty;
            totalAmount += lineTotal;
        }

        res.setItems(items);
        res.setTotalQuantity(totalQty);
        res.setTotalAmount(totalAmount);
        return res;
    }
}
