package com.example.fashion_store.dto.admin.product;

import java.util.List;

public class AdminProductUpdateRequest {

    private String name;
    private String description;
    private Double basePrice;
    private Double weight;          // ✅ thêm weight
    private String imageUrl;        // ✅ thêm ảnh product
    private Integer categoryId;
    private Boolean visible;

    private List<AdminVariantRequest> variants;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Double getBasePrice() { return basePrice; }
    public void setBasePrice(Double basePrice) { this.basePrice = basePrice; }

    public Double getWeight() { return weight; }
    public void setWeight(Double weight) { this.weight = weight; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public Integer getCategoryId() { return categoryId; }
    public void setCategoryId(Integer categoryId) { this.categoryId = categoryId; }

    public Boolean getVisible() { return visible; }
    public void setVisible(Boolean visible) { this.visible = visible; }

    public List<AdminVariantRequest> getVariants() { return variants; }
    public void setVariants(List<AdminVariantRequest> variants) { this.variants = variants; }
}
