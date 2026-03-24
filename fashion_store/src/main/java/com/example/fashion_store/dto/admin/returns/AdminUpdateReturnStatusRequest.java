package com.example.fashion_store.dto.admin.returns;

public class AdminUpdateReturnStatusRequest {
    private String status; // DA_DUYET / TU_CHOI / DA_HOAN_TIEN
    private Double refundAmount; // optional (ghi nhận số tiền hoàn)
    private String adminNote;    // optional

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Double getRefundAmount() { return refundAmount; }
    public void setRefundAmount(Double refundAmount) { this.refundAmount = refundAmount; }

    public String getAdminNote() { return adminNote; }
    public void setAdminNote(String adminNote) { this.adminNote = adminNote; }
}
