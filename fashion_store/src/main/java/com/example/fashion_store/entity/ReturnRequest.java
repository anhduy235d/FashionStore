package com.example.fashion_store.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "phieu_doi_tra")
public class ReturnRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ma_phieu")
    private Integer id;

    // VD: "DOI_HANG" / "TRA_HANG"
    @Column(name = "loai")
    private String type;

    // Lý do chung (optional) - hoặc bạn chỉ dùng reason ở chi tiết
    @Column(name = "ly_do")
    private String reason;

    @Column(name = "ngay_tao")
    private LocalDateTime createdAt;

    // "CHO_XAC_NHAN", "DA_DUYET", "TU_CHOI", "DA_HUY", "DA_HOAN_TIEN"
    @Column(name = "trang_thai")
    private String status;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "don_hang_ma_don_hang")
    private Order order;

    @Column(name = "phi_doi_tra", nullable = false)
    private Double returnFee;

    @OneToMany(mappedBy = "returnRequest", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ReturnRequestItem> items = new ArrayList<>();

    @PrePersist
    public void prePersist() {
        if (createdAt == null) createdAt = LocalDateTime.now();
        if (status == null) status = "CHO_XAC_NHAN";
        if (returnFee == null) returnFee = 0.0;
    }

    // getters/setters
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Order getOrder() { return order; }
    public void setOrder(Order order) { this.order = order; }

    public Double getReturnFee() { return returnFee; }
    public void setReturnFee(Double returnFee) { this.returnFee = returnFee; }

    public List<ReturnRequestItem> getItems() { return items; }
    public void setItems(List<ReturnRequestItem> items) { this.items = items; }
}
