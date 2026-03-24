package com.example.fashion_store.service;

import com.example.fashion_store.dto.order.*;
import jakarta.servlet.http.HttpSession;

import java.util.List;

public interface OrderService {
    CheckoutResponse checkout(CheckoutRequest request, HttpSession session);

    List<OrderSummaryResponse> myOrders();

    OrderDetailResponse getMyOrderDetail(Integer orderId);

    void cancelMyOrder(Integer orderId);

    List<OrderSummaryResponse> adminListOrders();

    void adminUpdateStatus(Integer orderId, UpdateOrderStatusRequest request);
}
