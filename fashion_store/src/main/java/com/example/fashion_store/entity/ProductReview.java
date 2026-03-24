package com.example.fashion_store.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "danh_gia_san_pham",
        uniqueConstraints = @UniqueConstraint(columnNames = "chi_tiet_don_hang_id"))

public class ProductReview {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ma_danh_gia")
    private Integer id;

    @Column(name = "so_sao")
    private Integer rating;

    @Column(name = "binh_luan")
    private String comment;

    @Column(name = "hinh_anh")
    private String image;

    @Column(name = "ngay_tao")
    private LocalDateTime createdAt;

    @ManyToOne
    @JoinColumn(name = "chi_tiet_don_hang_id")
    private OrderItem orderItem;

    @ManyToOne
    @JoinColumn(name = "khach_hang_ma_khach_hang")
    private KhachHang customer;

    @ManyToOne
    @JoinColumn(name = "san_pham_ma_san_pham")
    private Product product;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Integer getRating() {
        return rating;
    }

    public void setRating(Integer rating) {
        this.rating = rating;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public OrderItem getOrderItem() {
        return orderItem;
    }

    public void setOrderItem(OrderItem orderItem) {
        this.orderItem = orderItem;
    }

    public KhachHang getCustomer() {
        return customer;
    }

    public void setCustomer(KhachHang customer) {
        this.customer = customer;
    }

    public Product getProduct() {
        return product;
    }

    public void setProduct(Product product) {
        this.product = product;
    }
}

