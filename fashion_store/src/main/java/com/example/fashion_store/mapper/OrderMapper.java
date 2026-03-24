package com.example.fashion_store.mapper;

import com.example.fashion_store.dto.order.OrderDetailResponse;
import com.example.fashion_store.entity.Order;
import com.example.fashion_store.entity.OrderItem;
import com.example.fashion_store.entity.ProductVariant;

import java.util.ArrayList;
import java.util.List;

public class OrderMapper {

    public static OrderDetailResponse toDetail(Order o) {
        OrderDetailResponse d = new OrderDetailResponse();
        d.setOrderId(o.getId());
        d.setStatus(o.getStatus());
        d.setPaid(o.getPaid());
        d.setHasReturnRequest(o.getHasReturnRequest());

        d.setTotalQuantity(o.getTotalQuantity() != null ? o.getTotalQuantity() : 0);
        d.setTotalAmount(o.getTotalAmount() != null ? o.getTotalAmount() : 0);
        d.setShippingFee(o.getShippingFee() != null ? o.getShippingFee() : 0);
        d.setGrandTotal(o.getGrandTotal() != null ? o.getGrandTotal() : 0);

        d.setCreatedAt(o.getCreatedAt());
        d.setUpdatedAt(o.getUpdatedAt());
        d.setDeliveredAt(o.getDeliveredAt());

        d.setReceiverName(o.getFullName());
        d.setReceiverPhone(o.getReceiverPhone());
        d.setReceiverEmail(o.getReceiverEmail());

        d.setDuong(o.getDuong());
        d.setXa(o.getXa());
        d.setHuyen(o.getHuyen());
        d.setTinh(o.getTinh());

        if (o.getPaymentMethod() != null) {
            d.setPaymentMethodId(o.getPaymentMethod().getId());
            d.setPaymentMethodName(o.getPaymentMethod().getName());
        }

        List<OrderDetailResponse.Item> items = new ArrayList<>();
        for (OrderItem oi : (o.getItems() == null ? List.<OrderItem>of() : o.getItems())) {
            items.add(toItem(oi));
        }
        d.setItems(items);
        return d;
    }

    public static OrderDetailResponse.Item toItem(OrderItem oi) {
        OrderDetailResponse.Item it = new OrderDetailResponse.Item();

        it.setOrderItemId(oi.getId()); // ✅ NEW (đổi/trả cần cái này)

        it.setQuantity(oi.getQuantity() != null ? oi.getQuantity() : 0);
        it.setUnitPrice(oi.getUnitPrice() != null ? oi.getUnitPrice() : 0);
        it.setDiscountAmount(it.getDiscountAmount() == null ? 0 : it.getDiscountAmount());
        it.setLineTotal(oi.getLineTotal() != null ? oi.getLineTotal() : 0);

        ProductVariant v = oi.getVariant();
        if (v != null) {
            it.setVariantId(v.getId());

            if (v.getProduct() != null) {
                it.setProductId(v.getProduct().getId());
                it.setProductName(v.getProduct().getName());
                try {
                    it.setImageUrl(v.getProduct().getImageUrl());
                } catch (Exception ignore) {
                }
            }

            if (v.getColor() != null)
                it.setColorName(v.getColor().getName());
            if (v.getSize() != null)
                it.setSizeName(v.getSize().getName());
        }

        return it;
    }
}
