package com.example.fashion_store.entity;

import jakarta.persistence.*;

@Entity
@Table(
        name = "gio_hang_chi_tiet",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = {"ma_gio_hang", "ma_san_pham_chi_tiet"})
        }
)
public class CartItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ma_gio_hang_ct")
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ma_gio_hang", nullable = false)
    private Cart cart;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ma_san_pham_chi_tiet", nullable = false)
    private ProductVariant productVariant;

    @Column(name = "so_luong", nullable = false)
    private int quantity;

    @Column(name = "don_gia")
    private Double unitPrice;

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public Cart getCart() { return cart; }
    public void setCart(Cart cart) { this.cart = cart; }

    public ProductVariant getProductVariant() { return productVariant; }
    public void setProductVariant(ProductVariant productVariant) { this.productVariant = productVariant; }

    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }

    public Double getUnitPrice() { return unitPrice; }
    public void setUnitPrice(Double unitPrice) { this.unitPrice = unitPrice; }
}
