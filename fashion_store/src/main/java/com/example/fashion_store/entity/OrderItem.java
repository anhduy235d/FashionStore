package com.example.fashion_store.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "chi_tiet_don_hang")
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "don_dat_hang_ma_don_hang")
    private Order order;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "chi_tiet_san_pham_id")
    private ProductVariant variant;

    @Column(name = "so_luong", nullable = false)
    private Integer quantity;

    @Column(name = "don_gia", nullable = false)
    private Double unitPrice;

    @Column(name = "so_tien_giam_gia", nullable = false)
    private Double discountAmount = 0.0;

    @Transient
    public Double getLineTotal() {
        double q = quantity == null ? 0 : quantity;
        double u = unitPrice == null ? 0 : unitPrice;
        double d = discountAmount == null ? 0 : discountAmount;
        return (u * q) - d;
    }

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public Order getOrder() { return order; }
    public void setOrder(Order order) { this.order = order; }

    public ProductVariant getVariant() { return variant; }
    public void setVariant(ProductVariant variant) { this.variant = variant; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }

    public Double getUnitPrice() { return unitPrice; }
    public void setUnitPrice(Double unitPrice) { this.unitPrice = unitPrice; }

    public Double getDiscountAmount() { return discountAmount; }
    public void setDiscountAmount(Double discountAmount) { this.discountAmount = discountAmount; }
}
