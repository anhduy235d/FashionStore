package com.example.fashion_store.dto.admin.color;

public class AdminColorResponse {
    private Integer id;
    private String name;
    private String colorCode;

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getColorCode() { return colorCode; }
    public void setColorCode(String colorCode) { this.colorCode = colorCode; }
}
