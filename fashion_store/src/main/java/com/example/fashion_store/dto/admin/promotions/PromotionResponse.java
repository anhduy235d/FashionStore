package com.example.fashion_store.dto.admin.promotions;

import java.time.LocalDateTime;

public class PromotionResponse {
    private Integer id;
    private String name;
    private String description;
    private String discountType;
    private String promotionType;
    private Double discountValue;
    private LocalDateTime startAt;
    private LocalDateTime endAt;
    private String status;

    public PromotionResponse() {}

    public PromotionResponse(Integer id, String name, String description, String discountType,
                             String promotionType, Double discountValue,
                             LocalDateTime startAt, LocalDateTime endAt, String status) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.discountType = discountType;
        this.promotionType = promotionType;
        this.discountValue = discountValue;
        this.startAt = startAt;
        this.endAt = endAt;
        this.status = status;
    }

    // getter/setter
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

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
