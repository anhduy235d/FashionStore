package com.example.fashion_store.dto.product;

import java.util.List;

public class ProductDetailResponse {
    private Integer id;
    private String name;
    private Double basePrice;
    private String imageUrl;
    private String description;
    private String categoryName;
    private String gender;

    private List<ProductColorOption> colors;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Double getBasePrice() {
        return basePrice;
    }

    public void setBasePrice(Double basePrice) {
        this.basePrice = basePrice;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public List<ProductColorOption> getColors() {
        return colors;
    }

    public void setColors(List<ProductColorOption> colors) {
        this.colors = colors;
    }
}
