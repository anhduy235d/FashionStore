package com.example.fashion_store.dto.order;

public class UpdateOrderStatusRequest {
    private String status;   // DA_XAC_NHAN / DANG_GIAO / HOAN_THANH / DA_HUY
    private Boolean paid;    // optional
    private Boolean hasReturnRequest; // optional

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Boolean getPaid() { return paid; }
    public void setPaid(Boolean paid) { this.paid = paid; }

    public Boolean getHasReturnRequest() { return hasReturnRequest; }
    public void setHasReturnRequest(Boolean hasReturnRequest) { this.hasReturnRequest = hasReturnRequest; }
}
