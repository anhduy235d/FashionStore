package com.example.fashion_store.dto.order;

import jakarta.validation.constraints.*;

public class CheckoutRequest {
    private Integer paymentMethodId;

    @NotBlank(message = "Tên người nhận không được để trống")
    private String fullName;

    @NotBlank(message = "Số điện thoại không được để trống")
    private String phone;

    private String email;

    @NotBlank(message = "Đường không được để trống")
    private String duong;

    private String xa;

    @NotBlank(message = "Huyện không được để trống")
    private String huyen;

    @NotBlank(message = "Tỉnh không được để trống")
    private String tinh;

    private Double shippingFee;
    private String promotionName;
    private String promotionCode;

//    private Integer provinceId;
//    private Integer districtId;
//    private String wardCode;


    // getters/setters
    public Integer getPaymentMethodId() { return paymentMethodId; }
    public void setPaymentMethodId(Integer paymentMethodId) { this.paymentMethodId = paymentMethodId; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getDuong() { return duong; }
    public void setDuong(String duong) { this.duong = duong; }

    public String getXa() { return xa; }
    public void setXa(String xa) { this.xa = xa; }

    public String getHuyen() { return huyen; }
    public void setHuyen(String huyen) { this.huyen = huyen; }

    public String getTinh() { return tinh; }
    public void setTinh(String tinh) { this.tinh = tinh; }

    public Double getShippingFee() { return shippingFee; }
    public void setShippingFee(Double shippingFee) { this.shippingFee = shippingFee; }

    public String getPromotionName() { return promotionName; }
    public void setPromotionName(String promotionName) { this.promotionName = promotionName; }

    public String getPromotionCode() {
        return promotionCode != null ? promotionCode : promotionName;
    }
    public void setPromotionCode(String promotionCode) {
        this.promotionCode = promotionCode;
    }
//    public Integer getProvinceId() { return provinceId; }
//    public void setProvinceId(Integer provinceId) { this.provinceId = provinceId; }
//
//    public Integer getDistrictId() { return districtId; }
//    public void setDistrictId(Integer districtId) { this.districtId = districtId; }
//
//    public String getWardCode() { return wardCode; }
//    public void setWardCode(String wardCode) { this.wardCode = wardCode; }
}
