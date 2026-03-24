package com.example.fashion_store.service.admin.impl;

import com.example.fashion_store.dto.admin.order.*;
import com.example.fashion_store.entity.*;
import com.example.fashion_store.repository.OrderRepository;
import com.example.fashion_store.service.admin.AdminOrderService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class AdminOrderServiceImpl implements AdminOrderService {

    private final OrderRepository orderRepository;

    public AdminOrderServiceImpl(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    @Override
    public List<AdminOrderResponse> getAll() {
        return orderRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toSummaryDto)
                .collect(Collectors.toList());
    }

    @Override
    public AdminOrderResponse getDetail(Integer id) {
        Order order = orderRepository.findDetailById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy đơn hàng"));
        return toDetailDto(order);
    }

    @Override
    public AdminOrderResponse updateStatus(Integer id, String status) {
        Order order = getOrder(id);
        order.setStatus(status);
        return toSummaryDto(orderRepository.save(order));
    }

    @Override
    public AdminOrderResponse markPaid(Integer id, boolean paid) {
        Order order = getOrder(id);
        order.setIsPaid(paid);
        return toSummaryDto(orderRepository.save(order));
    }

    @Override
    public AdminOrderResponse markDelivered(Integer id) {
        Order order = getOrder(id);
        order.setDeliveredAt(LocalDateTime.now());
        order.setStatus("COMPLETED");
        return toSummaryDto(orderRepository.save(order));
    }

    @Override
    public AdminOrderResponse cancel(Integer id) {
        Order order = getOrder(id);
        order.setStatus("CANCELED");
        return toSummaryDto(orderRepository.save(order));
    }

    // ================= HELPER =================

    private Order getOrder(Integer id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy đơn hàng"));
    }

    private AdminOrderResponse toSummaryDto(Order o) {
        AdminOrderResponse dto = new AdminOrderResponse();
        dto.setId(o.getId());
        dto.setReceiverName(o.getFullName());
        dto.setReceiverPhone(o.getReceiverPhone());
        dto.setTotalAmount(o.getTotalAmount());
        dto.setShippingFee(o.getShippingFee());
        dto.setGrandTotal(o.getGrandTotal());
        dto.setStatus(o.getStatus());
        dto.setPaid(o.getIsPaid());
        dto.setCreatedAt(o.getCreatedAt());
        dto.setDeliveredAt(o.getDeliveredAt());

        dto.setCustomerEmail(
                o.getCustomer() != null ? o.getCustomer().getEmail() : null);

        dto.setPaymentMethodName(
                o.getPaymentMethod() != null ? o.getPaymentMethod().getName() : null);

        return dto;
    }

    private AdminOrderResponse toDetailDto(Order o) {
        AdminOrderResponse dto = toSummaryDto(o);

        dto.setItems(
                o.getItems().stream().map(i -> {
                    AdminOrderItemResponse ir = new AdminOrderItemResponse();
                    ir.setProductName(i.getVariant().getProduct().getName());
                    ir.setColor(i.getVariant().getColor().getName());
                    ir.setSize(i.getVariant().getSize().getName());
                    ir.setQuantity(i.getQuantity());
                    ir.setUnitPrice(i.getUnitPrice());
                    ir.setLineTotal(i.getLineTotal());
                    return ir;
                }).collect(Collectors.toList()));

        return dto;
    }
}
