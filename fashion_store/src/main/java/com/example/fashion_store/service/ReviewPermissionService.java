package com.example.fashion_store.service;

import com.example.fashion_store.entity.Order;
import com.example.fashion_store.entity.OrderItem;
import com.example.fashion_store.exception.BadRequestException;
import com.example.fashion_store.exception.ForbiddenException;
import com.example.fashion_store.repository.OrderItemRepository;
import com.example.fashion_store.repository.ProductReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ReviewPermissionService {

    private final OrderItemRepository orderItemRepository;
    private final ProductReviewRepository productReviewRepository;

    public void validateCanReview(Integer orderItemId, Integer customerId) {

        OrderItem item = orderItemRepository.findById(orderItemId)
                .orElseThrow(() ->
                        new BadRequestException("Chi tiết đơn hàng không tồn tại"));

        Order order = item.getOrder();
        if (order == null || order.getCustomer() == null) {
            throw new BadRequestException("Đơn hàng không hợp lệ");
        }

        if (!order.getCustomer().getId().equals(customerId)) {
            throw new ForbiddenException("Không phải đơn hàng của bạn");
        }

        if (!Boolean.TRUE.equals(order.getPaid())) {
            throw new BadRequestException("Đơn hàng chưa thanh toán");
        }

        if (!(
                "COMPLETED".equals(order.getStatus()) ||
                        "HOAN_THANH".equals(order.getStatus())
        )) {
            throw new BadRequestException("Đơn hàng chưa hoàn thành");
        }

        if (productReviewRepository.existsByOrderItem_Id(orderItemId)) {
            throw new BadRequestException("Bạn đã đánh giá sản phẩm này rồi");
        }
    }
}
