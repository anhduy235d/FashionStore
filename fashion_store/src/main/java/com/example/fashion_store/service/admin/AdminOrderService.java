package com.example.fashion_store.service.admin;

import com.example.fashion_store.dto.admin.order.AdminOrderResponse;

import java.util.List;

public interface AdminOrderService {

    List<AdminOrderResponse> getAll();

    AdminOrderResponse getDetail(Integer id);

    AdminOrderResponse updateStatus(Integer id, String status);

    AdminOrderResponse markPaid(Integer id, boolean paid);

    AdminOrderResponse markDelivered(Integer id);

    AdminOrderResponse cancel(Integer id);
}
