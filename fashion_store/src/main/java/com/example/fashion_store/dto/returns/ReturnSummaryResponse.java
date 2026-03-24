package com.example.fashion_store.dto.returns;

import java.time.LocalDateTime;

public class ReturnSummaryResponse {
    private Integer id;
    private Integer orderId;
    private String status;
    private String type;
    private Double returnFee;
    private LocalDateTime createdAt;

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public Integer getOrderId() { return orderId; }
    public void setOrderId(Integer orderId) { this.orderId = orderId; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public Double getReturnFee() { return returnFee; }
    public void setReturnFee(Double returnFee) { this.returnFee = returnFee; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
