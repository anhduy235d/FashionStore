package com.example.fashion_store.service;

import com.example.fashion_store.entity.Promotion;

import java.time.LocalDateTime;

public class PromotionCalculator {

    public static boolean isPromotionActive(Promotion p, LocalDateTime now) {
        if (p == null) return false;
        if (p.isDeleted()) return false;

        // status: "ACTIVE" / "INACTIVE" / "EXPIRED"
        if (p.getStatus() != null && !"ACTIVE".equalsIgnoreCase(p.getStatus())) return false;

        if (p.getStartAt() != null && now.isBefore(p.getStartAt())) return false;
        if (p.getEndAt() != null && now.isAfter(p.getEndAt())) return false;

        return true;
    }

    public static double calcLineDiscount(Promotion p, double unitPrice, int qty, LocalDateTime now) {
        if (p == null) return 0.0;
        if (!isPromotionActive(p, now)) return 0.0;

        // chỉ áp PRODUCT cho đúng nghiệp vụ bạn đang làm
        if (p.getPromotionType() == null || !"PRODUCT".equalsIgnoreCase(p.getPromotionType())) {
            return 0.0;
        }

        if (qty <= 0) return 0.0;
        if (unitPrice < 0) unitPrice = 0.0;

        double lineSubTotal = unitPrice * qty;
        if (lineSubTotal <= 0) return 0.0;

        double value = p.getDiscountValue() == null ? 0.0 : p.getDiscountValue();
        if (value <= 0) return 0.0;

        double discount = 0.0;

        String type = p.getDiscountType() == null ? "" : p.getDiscountType().trim().toUpperCase();
        switch (type) {
            case "PERCENT": {
                double percent = Math.max(0.0, Math.min(100.0, value));
                discount = lineSubTotal * (percent / 100.0);
                break;
            }
            case "AMOUNT": {
                // value = số tiền giảm / 1 sản phẩm (per unit)
                double perUnit = Math.max(0.0, value);
                discount = perUnit * qty;
                break;
            }
            default:
                discount = 0.0;
        }

        // không cho giảm vượt quá tổng dòng
        if (discount > lineSubTotal) discount = lineSubTotal;

        // optional: làm tròn 0 chữ số (tiền VNĐ), muốn thì bật
        // discount = Math.round(discount);

        return discount;
    }
}
