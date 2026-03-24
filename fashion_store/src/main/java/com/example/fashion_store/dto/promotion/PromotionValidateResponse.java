package com.example.fashion_store.dto.promotion;

import java.time.LocalDateTime;

public class PromotionValidateResponse {
    private Integer id;
    private String name;
    private String discountType;
    private Double value;
    private String promotionType;
    private String status;
    private LocalDateTime startAt;
    private LocalDateTime endAt;

    public PromotionValidateResponse() {}

    public PromotionValidateResponse(Integer id, String name, String discountType,
                                     Double value, String promotionType, String status,
                                     LocalDateTime startAt, LocalDateTime endAt) {
        this.id = id;
        this.name = name;
        this.discountType = discountType;
        this.value = value;
        this.promotionType = promotionType;
        this.status = status;
        this.startAt = startAt;
        this.endAt = endAt;
    }

    // getters/setters...
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDiscountType() { return discountType; }
    public void setDiscountType(String discountType) { this.discountType = discountType; }

    public Double getValue() { return value; }
    public void setValue(Double value) { this.value = value; }

    public String getPromotionType() { return promotionType; }
    public void setPromotionType(String promotionType) { this.promotionType = promotionType; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getStartAt() { return startAt; }
    public void setStartAt(LocalDateTime startAt) { this.startAt = startAt; }

    public LocalDateTime getEndAt() { return endAt; }
    public void setEndAt(LocalDateTime endAt) { this.endAt = endAt; }
}
