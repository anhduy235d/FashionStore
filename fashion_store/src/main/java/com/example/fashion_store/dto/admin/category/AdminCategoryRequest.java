package com.example.fashion_store.dto.admin.category;

public class AdminCategoryRequest {
    private String name;   // tên danh mục
    private String gender; // "Nam" / "Nu"

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }
}
