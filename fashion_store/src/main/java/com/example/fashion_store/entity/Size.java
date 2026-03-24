package com.example.fashion_store.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "kich_co")
public class Size {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ma_kich_co")
    private Integer id;

    @Column(name = "ten_kich_co")
    private String name; // S/M/L/...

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
}
