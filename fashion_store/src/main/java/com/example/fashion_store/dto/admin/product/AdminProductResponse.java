package com.example.fashion_store.dto.admin.product;

import java.util.List;

public class AdminProductResponse {

    private Integer id;
    private String name;
    private String description;
    private Double basePrice;
    private Double weight;
    private String imageUrl;
    private Boolean visible;

    private Integer categoryId;
    private String categoryName;

    private List<AdminVariantResponse> variants;

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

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

    public Boolean getVisible() { return visible; }
    public void setVisible(Boolean visible) { this.visible = visible; }

    public Integer getCategoryId() { return categoryId; }
    public void setCategoryId(Integer categoryId) { this.categoryId = categoryId; }

    public String getCategoryName() { return categoryName; }
    public void setCategoryName(String categoryName) { this.categoryName = categoryName; }

    public List<AdminVariantResponse> getVariants() { return variants; }
    public void setVariants(List<AdminVariantResponse> variants) { this.variants = variants; }
}
