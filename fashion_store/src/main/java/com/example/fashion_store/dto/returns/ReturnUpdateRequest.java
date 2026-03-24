package com.example.fashion_store.dto.returns;

import java.util.List;

public class ReturnUpdateRequest {
    private String reason; // reason chung (optional)
    private List<Item> items;

    public static class Item {
        private Integer itemId; // id của chi_tiet_phieu_doi_tra
        private String reason;
        private String evidenceImageUrl;

        public Integer getItemId() { return itemId; }
        public void setItemId(Integer itemId) { this.itemId = itemId; }

        public String getReason() { return reason; }
        public void setReason(String reason) { this.reason = reason; }

        public String getEvidenceImageUrl() { return evidenceImageUrl; }
        public void setEvidenceImageUrl(String evidenceImageUrl) { this.evidenceImageUrl = evidenceImageUrl; }
    }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }

    public List<Item> getItems() { return items; }
    public void setItems(List<Item> items) { this.items = items; }
}
