package com.example.fashion_store.entity;

public enum OrderStatus {
    PENDING,       // Chờ xác nhận
    CONFIRMED,     // Đã xác nhận
    PROCESSING,    // Đang xử lý
    SHIPPING,      // Đang giao
    COMPLETED,     // Đã giao
    CANCELED       // Đã hủy
}
