package com.example.fashion_store.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "don_dat_hang")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ma_don_hang")
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "khach_hang_ma_khach_hang")
    private KhachHang customer;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "phuong_thuc_thanh_toan_maptthanh_toan")
    private PaymentMethod paymentMethod;

    @Column(name = "ten_nguoi_nhan")
    private String fullName;

    @Column(name = "so_dien_thoai_nguoi_nhan", nullable = false)
    private String receiverPhone;


    @Column(name = "email_nguoi_nhan")
    private String receiverEmail;

    @Column(name = "duong")
    private String duong;

    @Column(name = "xa")
    private String xa;

    @Column(name = "huyen")
    private String huyen;

    @Column(name = "tinh")
    private String tinh;

    @Column(name = "tong_gia", nullable = false)
    private Double totalAmount;

    @Column(name = "phi_giao_hang", nullable = false)
    private Double shippingFee;

    @Column(name = "tong_so_luong", nullable = false)
    private Integer totalQuantity;

    @Column(name = "trang_thai")
    private String status;

    @Column(name = "co_yeu_cau_doi_tra", nullable = false)
    private Boolean hasReturnRequest;

    @Column(name = "co_thanh_toan", nullable = false)
    private Boolean isPaid;

    @Column(name = "ngay_tao")
    private LocalDateTime createdAt;

    @Column(name = "ngay_cap_nhat")
    private LocalDateTime updatedAt;

    @Column(name = "ngay_giao")
    private LocalDateTime deliveredAt;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<OrderItem> items = new ArrayList<>();

    @Transient
    public Double getGrandTotal() {
        double t = totalAmount == null ? 0 : totalAmount;
        double s = shippingFee == null ? 0 : shippingFee;
        return t + s;
    }

    @PrePersist
    public void prePersist() {
        LocalDateTime now = LocalDateTime.now();
        if (createdAt == null) createdAt = now;
        if (updatedAt == null) updatedAt = now;

        if (totalAmount == null) totalAmount = 0.0;
        if (shippingFee == null) shippingFee = 0.0;
        if (totalQuantity == null) totalQuantity = 0;

        if (hasReturnRequest == null) hasReturnRequest = false;
        if (isPaid == null) isPaid = false;
        if (status == null) status = "CHO_XAC_NHAN";
    }

    @PreUpdate
    public void preUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // getters/setters
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public KhachHang getCustomer() { return customer; }
    public void setCustomer(KhachHang customer) { this.customer = customer; }

    public PaymentMethod getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(PaymentMethod paymentMethod) { this.paymentMethod = paymentMethod; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getReceiverPhone() { return receiverPhone; }
    public void setReceiverPhone(String receiverPhone) { this.receiverPhone = receiverPhone; }
    public Boolean getPaid() {
        return isPaid;
    }

    public void setPaid(Boolean paid) {
        isPaid = paid;
    }

    public String getReceiverEmail() { return receiverEmail; }
    public void setReceiverEmail(String receiverEmail) { this.receiverEmail = receiverEmail; }

    public String getDuong() { return duong; }
    public void setDuong(String duong) { this.duong = duong; }

    public String getXa() { return xa; }
    public void setXa(String xa) { this.xa = xa; }

    public String getHuyen() { return huyen; }
    public void setHuyen(String huyen) { this.huyen = huyen; }

    public String getTinh() { return tinh; }
    public void setTinh(String tinh) { this.tinh = tinh; }

    public Double getTotalAmount() { return totalAmount; }
    public void setTotalAmount(Double totalAmount) { this.totalAmount = totalAmount; }

    public Double getShippingFee() { return shippingFee; }
    public void setShippingFee(Double shippingFee) { this.shippingFee = shippingFee; }

    public Integer getTotalQuantity() { return totalQuantity; }
    public void setTotalQuantity(Integer totalQuantity) { this.totalQuantity = totalQuantity; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Boolean getHasReturnRequest() { return hasReturnRequest; }
    public void setHasReturnRequest(Boolean hasReturnRequest) { this.hasReturnRequest = hasReturnRequest; }

    public Boolean getIsPaid() { return isPaid; }
    public void setIsPaid(Boolean paid) { isPaid = paid; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public LocalDateTime getDeliveredAt() { return deliveredAt; }
    public void setDeliveredAt(LocalDateTime deliveredAt) { this.deliveredAt = deliveredAt; }

    public List<OrderItem> getItems() { return items; }
    public void setItems(List<OrderItem> items) { this.items = items; }
}
