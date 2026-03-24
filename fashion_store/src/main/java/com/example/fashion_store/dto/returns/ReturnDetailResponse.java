package com.example.fashion_store.dto.returns;

import java.time.LocalDateTime;
import java.util.List;

public class ReturnDetailResponse {
    private Integer id;
    private Integer orderId;
    private String status;
    private String type;
    private String reason;
    private Double returnFee;
    private LocalDateTime createdAt;

    private List<Item> items;

    public static class Item {
        private Integer id;
        private Integer orderItemId;
        private Integer variantId;
        private String productName;
        private String colorName;
        private String sizeName;
        private Integer quantity;
        private String reason;
        private String evidenceImageUrl;

        public Integer getId() { return id; }
        public void setId(Integer id) { this.id = id; }

        public Integer getOrderItemId() { return orderItemId; }
        public void setOrderItemId(Integer orderItemId) { this.orderItemId = orderItemId; }

        public Integer getVariantId() { return variantId; }
        public void setVariantId(Integer variantId) { this.variantId = variantId; }

        public String getProductName() { return productName; }
        public void setProductName(String productName) { this.productName = productName; }

        public String getColorName() { return colorName; }
        public void setColorName(String colorName) { this.colorName = colorName; }

        public String getSizeName() { return sizeName; }
        public void setSizeName(String sizeName) { this.sizeName = sizeName; }

        public Integer getQuantity() { return quantity; }
        public void setQuantity(Integer quantity) { this.quantity = quantity; }

        public String getReason() { return reason; }
        public void setReason(String reason) { this.reason = reason; }

        public String getEvidenceImageUrl() { return evidenceImageUrl; }
        public void setEvidenceImageUrl(String evidenceImageUrl) { this.evidenceImageUrl = evidenceImageUrl; }
    }

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public Integer getOrderId() { return orderId; }
    public void setOrderId(Integer orderId) { this.orderId = orderId; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }

    public Double getReturnFee() { return returnFee; }
    public void setReturnFee(Double returnFee) { this.returnFee = returnFee; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public List<Item> getItems() { return items; }
    public void setItems(List<Item> items) { this.items = items; }
}
