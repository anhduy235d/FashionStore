package com.example.fashion_store.controller;

import com.example.fashion_store.dto.order.*;
import com.example.fashion_store.service.OrderService;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) { this.orderService = orderService; }

    @PostMapping("/checkout")
    public ResponseEntity<CheckoutResponse> checkout(@Valid @RequestBody CheckoutRequest request, HttpSession session) {
        return ResponseEntity.ok(orderService.checkout(request, session));
    }

    @GetMapping("/my")
    public ResponseEntity<List<OrderSummaryResponse>> myOrders() {
        return ResponseEntity.ok(orderService.myOrders());
    }

    @GetMapping("/my/{orderId}")
    public ResponseEntity<OrderDetailResponse> myOrderDetail(@PathVariable Integer orderId) {
        return ResponseEntity.ok(orderService.getMyOrderDetail(orderId));
    }

    @PutMapping("/my/{orderId}/cancel")
    public ResponseEntity<String> cancel(@PathVariable Integer orderId) {
        orderService.cancelMyOrder(orderId);
        return ResponseEntity.ok("Hủy đơn thành công");
    }

    // ================= ADMIN =================
    @GetMapping("/admin")
    public ResponseEntity<List<OrderSummaryResponse>> adminList() {
        return ResponseEntity.ok(orderService.adminListOrders());
    }

    @PutMapping("/admin/{orderId}/status")
    public ResponseEntity<String> adminUpdateStatus(
            @PathVariable Integer orderId,
            @RequestBody UpdateOrderStatusRequest request
    ) {
        orderService.adminUpdateStatus(orderId, request);
        return ResponseEntity.ok("Cập nhật trạng thái thành công");
    }
}
