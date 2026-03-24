package com.example.fashion_store.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "mau_sac")
public class Color {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ma_mau")
    private Integer id;

    @Column(name = "ten_mau")
    private String name;

    @Column(name = "ma_bang_mau")
    private String colorCode;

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

    public String getColorCode() {
        return colorCode;
    }

    public void setColorCode(String colorCode) {
        this.colorCode = colorCode;
    }
}
