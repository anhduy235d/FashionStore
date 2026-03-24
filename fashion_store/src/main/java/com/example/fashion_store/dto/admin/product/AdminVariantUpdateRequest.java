package com.example.fashion_store.dto.admin.product;

public class AdminVariantUpdateRequest {
    private Integer stock;
    private Double extraPrice;
    private String imageUrl;

    public Integer getStock() { return stock; }
    public void setStock(Integer stock) { this.stock = stock; }

    public Double getExtraPrice() { return extraPrice; }
    public void setExtraPrice(Double extraPrice) { this.extraPrice = extraPrice; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
}