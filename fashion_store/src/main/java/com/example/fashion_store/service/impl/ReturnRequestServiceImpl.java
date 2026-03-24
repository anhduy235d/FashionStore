package com.example.fashion_store.service.impl;

import com.example.fashion_store.dto.returns.*;
import com.example.fashion_store.entity.*;
import com.example.fashion_store.repository.*;
import com.example.fashion_store.service.ReturnRequestService;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class ReturnRequestServiceImpl implements ReturnRequestService {

    private final ReturnRequestRepository returnRequestRepository;
    private final ReturnRequestItemRepository returnRequestItemRepository;
    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final KhachHangRepository khachHangRepository;

    public ReturnRequestServiceImpl(
            ReturnRequestRepository returnRequestRepository,
            ReturnRequestItemRepository returnRequestItemRepository,
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository,
            KhachHangRepository khachHangRepository
    ) {
        this.returnRequestRepository = returnRequestRepository;
        this.returnRequestItemRepository = returnRequestItemRepository;
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.khachHangRepository = khachHangRepository;
    }

    private KhachHang currentUserOrThrow() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || auth instanceof AnonymousAuthenticationToken) {
            throw new RuntimeException("Bạn chưa đăng nhập");
        }
        return khachHangRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Override
    @Transactional
    public ReturnDetailResponse create(ReturnCreateRequest request) {
        KhachHang current = currentUserOrThrow();

        if (request == null) throw new RuntimeException("Dữ liệu không hợp lệ");
        if (request.getOrderId() == null) throw new RuntimeException("Thiếu orderId");
        if (request.getItems() == null || request.getItems().isEmpty())
            throw new RuntimeException("Bạn phải chọn ít nhất 1 sản phẩm để đổi trả");

        Order order = orderRepository.findDetailById(request.getOrderId())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy đơn hàng"));

        if (order.getCustomer() == null || !order.getCustomer().getId().equals(current.getId()))
            throw new RuntimeException("Bạn không có quyền tạo đổi trả cho đơn này");

        // check thời gian đổi trả: trong 7 ngày kể từ ngày giao thành công
        if (order.getDeliveredAt() == null)
            throw new RuntimeException("Đơn hàng chưa giao thành công, không thể tạo đổi trả");

        long days = Duration.between(order.getDeliveredAt(), LocalDateTime.now()).toDays();
        if (days > 7) throw new RuntimeException("Đơn đã quá hạn đổi trả (quá 7 ngày)");

        ReturnRequest rr = new ReturnRequest();
        rr.setOrder(order);
        rr.setType(request.getType() != null ? request.getType() : "TRA_HANG");
        rr.setReason(null);
        rr.setReturnFee(request.getReturnFee() != null ? request.getReturnFee() : 0.0);
        rr.setStatus("CHO_XAC_NHAN");

        List<String> pendingStatuses = List.of("CHO_XAC_NHAN", "DA_DUYET"); // coi như đang xử lý
        List<ReturnRequestItem> items = new ArrayList<>();

        for (ReturnCreateRequest.Item it : request.getItems()) {
            if (it.getOrderItemId() == null) throw new RuntimeException("Thiếu orderItemId");
            if (it.getQuantity() == null || it.getQuantity() <= 0) throw new RuntimeException("Số lượng đổi trả không hợp lệ");

            OrderItem oi = orderItemRepository.findById(it.getOrderItemId())
                    .orElseThrow(() -> new RuntimeException("Không tìm thấy orderItemId=" + it.getOrderItemId()));

            // đảm bảo orderItem thuộc đúng order
            if (oi.getOrder() == null || !oi.getOrder().getId().equals(order.getId()))
                throw new RuntimeException("OrderItem không thuộc đơn hàng này: " + oi.getId());

            // chặn tạo trùng nếu item đã có phiếu đang xử lý
            boolean exists = returnRequestItemRepository
                    .existsByOrderItem_IdAndReturnRequest_StatusIn(oi.getId(), pendingStatuses);
            if (exists) throw new RuntimeException("Sản phẩm này đã có phiếu đổi trả đang xử lý. orderItemId=" + oi.getId());

            ReturnRequestItem ri = new ReturnRequestItem();
            ri.setReturnRequest(rr);
            ri.setOrderItem(oi);
            ri.setQuantity(it.getQuantity());
            ri.setReason(it.getReason());
            ri.setEvidenceImageUrl(it.getEvidenceImageUrl());

            items.add(ri);
        }

        rr.getItems().addAll(items);
        ReturnRequest saved = returnRequestRepository.save(rr);

        // đánh dấu order có yêu cầu đổi trả
        order.setHasReturnRequest(true);

        return toDetail(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ReturnSummaryResponse> myReturns() {
        KhachHang current = currentUserOrThrow();
        List<ReturnRequest> list = returnRequestRepository.findByOrder_Customer_IdOrderByCreatedAtDesc(current.getId());
        List<ReturnSummaryResponse> res = new ArrayList<>();
        for (ReturnRequest r : list) res.add(toSummary(r));
        return res;
    }

    @Override
    @Transactional(readOnly = true)
    public ReturnDetailResponse myReturnDetail(Integer id) {
        KhachHang current = currentUserOrThrow();
        ReturnRequest rr = returnRequestRepository.findByIdAndOrder_Customer_Id(id, current.getId())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy phiếu đổi trả"));
        return toDetail(rr);
    }

    @Override
    @Transactional
    public void cancelMyReturn(Integer id) {
        KhachHang current = currentUserOrThrow();
        ReturnRequest rr = returnRequestRepository.findByIdAndOrder_Customer_Id(id, current.getId())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy phiếu đổi trả"));

        if (!"CHO_XAC_NHAN".equals(rr.getStatus()))
            throw new RuntimeException("Chỉ được hủy khi phiếu đang CHO_XAC_NHAN");

        rr.setStatus("DA_HUY");
        returnRequestRepository.save(rr);
    }

    @Override
    @Transactional
    public ReturnDetailResponse updateMyReturn(Integer id, ReturnUpdateRequest request) {
        KhachHang current = currentUserOrThrow();
        ReturnRequest rr = returnRequestRepository.findByIdAndOrder_Customer_Id(id, current.getId())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy phiếu đổi trả"));

        if (!"CHO_XAC_NHAN".equals(rr.getStatus()))
            throw new RuntimeException("Chỉ được cập nhật khi phiếu đang CHO_XAC_NHAN");

        if (request != null && request.getItems() != null) {
            // update từng item theo itemId
            for (ReturnUpdateRequest.Item it : request.getItems()) {
                if (it.getItemId() == null) continue;
                ReturnRequestItem ri = returnRequestItemRepository.findById(it.getItemId())
                        .orElseThrow(() -> new RuntimeException("Không tìm thấy returnItemId=" + it.getItemId()));

                if (ri.getReturnRequest() == null || !ri.getReturnRequest().getId().equals(rr.getId()))
                    throw new RuntimeException("Item không thuộc phiếu này");

                if (it.getReason() != null) ri.setReason(it.getReason());
                if (it.getEvidenceImageUrl() != null) ri.setEvidenceImageUrl(it.getEvidenceImageUrl());
            }
        }

        return toDetail(rr);
    }

    // ===== mappers =====
    private ReturnSummaryResponse toSummary(ReturnRequest rr) {
        ReturnSummaryResponse s = new ReturnSummaryResponse();
        s.setId(rr.getId());
        s.setOrderId(rr.getOrder() != null ? rr.getOrder().getId() : null);
        s.setStatus(rr.getStatus());
        s.setType(rr.getType());
        s.setReturnFee(rr.getReturnFee());
        s.setCreatedAt(rr.getCreatedAt());
        return s;
    }

    private ReturnDetailResponse toDetail(ReturnRequest rr) {
        ReturnDetailResponse d = new ReturnDetailResponse();
        d.setId(rr.getId());
        d.setOrderId(rr.getOrder() != null ? rr.getOrder().getId() : null);
        d.setStatus(rr.getStatus());
        d.setType(rr.getType());
        d.setReason(rr.getReason());
        d.setReturnFee(rr.getReturnFee());
        d.setCreatedAt(rr.getCreatedAt());

        List<ReturnDetailResponse.Item> items = new ArrayList<>();
        for (ReturnRequestItem ri : rr.getItems()) {
            ReturnDetailResponse.Item it = new ReturnDetailResponse.Item();
            it.setId(ri.getId());
            it.setOrderItemId(ri.getOrderItem() != null ? ri.getOrderItem().getId() : null);

            if (ri.getOrderItem() != null && ri.getOrderItem().getVariant() != null) {
                ProductVariant v = ri.getOrderItem().getVariant();
                it.setVariantId(v.getId());
                it.setProductName(v.getProduct() != null ? v.getProduct().getName() : null);
                it.setColorName(v.getColor() != null ? v.getColor().getName() : null);
                it.setSizeName(v.getSize() != null ? v.getSize().getName() : null);
            }

            it.setQuantity(ri.getQuantity());
            it.setReason(ri.getReason());
            it.setEvidenceImageUrl(ri.getEvidenceImageUrl());

            items.add(it);
        }
        d.setItems(items);
        return d;
    }
}
