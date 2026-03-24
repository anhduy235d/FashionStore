package com.example.fashion_store.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "danh_muc")
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ma_danh_muc")
    private Integer id;

    @Column(name = "tendm")
    private String name;

    @Column(name = "mota")
    private String description;

    @Column(name = "phai")
    private String gender; // Nam / Nữ / Unisex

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

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }
}
