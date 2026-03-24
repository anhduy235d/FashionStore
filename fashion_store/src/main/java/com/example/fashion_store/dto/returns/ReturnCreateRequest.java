package com.example.fashion_store.dto.returns;

import java.util.List;

public class ReturnCreateRequest {
    private Integer orderId;
    private String type;     // DOI_HANG / TRA_HANG
    private Double returnFee;

    private List<Item> items;

    public static class Item {
        private Integer orderItemId;
        private Integer quantity;
        private String reason;
        private String evidenceImageUrl; // nếu bạn dùng upload file -> backend trả URL rồi set vào đây

        public Integer getOrderItemId() { return orderItemId; }
        public void setOrderItemId(Integer orderItemId) { this.orderItemId = orderItemId; }

        public Integer getQuantity() { return quantity; }
        public void setQuantity(Integer quantity) { this.quantity = quantity; }

        public String getReason() { return reason; }
        public void setReason(String reason) { this.reason = reason; }

        public String getEvidenceImageUrl() { return evidenceImageUrl; }
        public void setEvidenceImageUrl(String evidenceImageUrl) { this.evidenceImageUrl = evidenceImageUrl; }
    }

    public Integer getOrderId() { return orderId; }
    public void setOrderId(Integer orderId) { this.orderId = orderId; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public Double getReturnFee() { return returnFee; }
    public void setReturnFee(Double returnFee) { this.returnFee = returnFee; }

    public List<Item> getItems() { return items; }
    public void setItems(List<Item> items) { this.items = items; }
}
