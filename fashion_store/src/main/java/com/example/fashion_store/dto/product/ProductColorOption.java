package com.example.fashion_store.dto.product;

import java.util.List;

public class ProductColorOption {
    private Integer colorId;
    private String colorName;
    private String colorCode;
    private String imageUrl;
    private List<ProductSizeOption> sizes;

    public Integer getColorId() {
        return colorId;
    }

    public void setColorId(Integer colorId) {
        this.colorId = colorId;
    }

    public String getColorName() {
        return colorName;
    }

    public void setColorName(String colorName) {
        this.colorName = colorName;
    }

    public String getColorCode() {
        return colorCode;
    }

    public void setColorCode(String colorCode) {
        this.colorCode = colorCode;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public List<ProductSizeOption> getSizes() {
        return sizes;
    }

    public void setSizes(List<ProductSizeOption> sizes) {
        this.sizes = sizes;
    }
}
