package com.example.fashion_store.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "phuong_thuc_thanh_toan")
public class PaymentMethod {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "maptthanh_toan")
    private Integer id;

    @Column(name = "ten_phuong_thuc")
    private String name;

    // getter/setter
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
}
