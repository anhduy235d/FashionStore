package com.example.fashion_store.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "khuyen_mai")
public class Promotion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ma_khuyen_mai")
    private Integer id;

    @Column(name = "ten_khuyen_mai")
    private String name;

    @Column(name = "mo_ta")
    private String description;

    // "PERCENT" hoặc "AMOUNT" (theo bạn tự quy ước)
    @Column(name = "hinh_thuc_giam")
    private String discountType;

    // "ORDER" hoặc "PRODUCT" (theo bạn tự quy ước)
    @Column(name = "loai_khuyen_mai")
    private String promotionType;

    @Column(name = "gia_tri_giam", nullable = false)
    private Double discountValue;

    @Column(name = "ngay_bat_dau")
    private LocalDateTime startAt;

    @Column(name = "ngay_ket_thuc")
    private LocalDateTime endAt;

    // "ACTIVE" / "INACTIVE" / "EXPIRED" (tuỳ bạn)
    @Column(name = "trang_thai")
    private String status;

    @Column(name = "is_deleted", nullable = false)
    private boolean deleted;

    // ===== Getter/Setter =====

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getDiscountType() { return discountType; }
    public void setDiscountType(String discountType) { this.discountType = discountType; }

    public String getPromotionType() { return promotionType; }
    public void setPromotionType(String promotionType) { this.promotionType = promotionType; }

    public Double getDiscountValue() { return discountValue; }
    public void setDiscountValue(Double discountValue) { this.discountValue = discountValue; }

    public LocalDateTime getStartAt() { return startAt; }
    public void setStartAt(LocalDateTime startAt) { this.startAt = startAt; }

    public LocalDateTime getEndAt() { return endAt; }
    public void setEndAt(LocalDateTime endAt) { this.endAt = endAt; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public boolean isDeleted() { return deleted; }
    public void setDeleted(boolean deleted) { this.deleted = deleted; }
}
