package com.example.fashion_store.dto.admin.promotions;

import java.time.LocalDateTime;

public class PromotionUpsertRequest {
    private String name;
    private String description;
    private String discountType;   // PERCENT / AMOUNT
    private String promotionType;  // PRODUCT / ORDER
    private Double discountValue;
    private LocalDateTime startAt;
    private LocalDateTime endAt;
    private String status;         // ACTIVE / INACTIVE

    // getter/setter
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getDiscountType() { return discountType; }
    public void setDiscountType(String discountType) { this.discountType = discountType; }

    public String getPromotionType() { return promotionType; }
    public void setPromotionType(String promotionType) { this.promotionType = promotionType; }

    public Double getDiscountValue() { return discountValue; }
    public void setDiscountValue(Double discountValue) { this.discountValue = discountValue; }

    public LocalDateTime getStartAt() { return startAt; }
    public void setStartAt(LocalDateTime startAt) { this.startAt = startAt; }

    public LocalDateTime getEndAt() { return endAt; }
    public void setEndAt(LocalDateTime endAt) { this.endAt = endAt; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
