package com.example.fashion_store.service.admin.impl;

import com.example.fashion_store.dto.admin.returns.AdminUpdateReturnStatusRequest;
import com.example.fashion_store.dto.returns.ReturnDetailResponse;
import com.example.fashion_store.dto.returns.ReturnSummaryResponse;
import com.example.fashion_store.entity.OrderItem;
import com.example.fashion_store.entity.ProductVariant;
import com.example.fashion_store.entity.ReturnRequest;
import com.example.fashion_store.entity.ReturnRequestItem;
import com.example.fashion_store.repository.ProductVariantRepository;
import com.example.fashion_store.repository.ReturnRequestRepository;
import com.example.fashion_store.service.admin.AdminReturnRequestService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class AdminReturnRequestServiceImpl implements AdminReturnRequestService {

    private final ReturnRequestRepository repo;
    private final ProductVariantRepository productVariantRepository;

    public AdminReturnRequestServiceImpl(ReturnRequestRepository repo,
                                         ProductVariantRepository productVariantRepository) {
        this.repo = repo;
        this.productVariantRepository = productVariantRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<ReturnSummaryResponse> listAll() {
        List<ReturnRequest> list = repo.findAll();
        list.sort((a, b) -> (b.getCreatedAt() != null ? b.getCreatedAt() : LocalDateTime.MIN)
                .compareTo(a.getCreatedAt() != null ? a.getCreatedAt() : LocalDateTime.MIN));

        List<ReturnSummaryResponse> res = new ArrayList<>();
        for (ReturnRequest r : list) {
            ReturnSummaryResponse s = new ReturnSummaryResponse();
            s.setId(r.getId());
            s.setOrderId(r.getOrder() != null ? r.getOrder().getId() : null);
            s.setStatus(r.getStatus());
            s.setType(r.getType());
            s.setReturnFee(r.getReturnFee());
            s.setCreatedAt(r.getCreatedAt());
            res.add(s);
        }
        return res;
    }

    @Override
    @Transactional(readOnly = true)
    public ReturnDetailResponse detail(Integer id) {
        ReturnRequest rr = repo.findWithDetailById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy phiếu đổi trả"));
        return toDetail(rr);
    }

    @Override
    @Transactional
    public void updateStatus(Integer id, AdminUpdateReturnStatusRequest req) {
        ReturnRequest rr = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy phiếu đổi trả"));

        if (req == null || req.getStatus() == null)
            throw new RuntimeException("Thiếu status");

        if ("DA_HUY".equals(rr.getStatus())) {
            throw new RuntimeException("Phiếu đã hủy, không thể cập nhật");
        }

        String oldStatus = rr.getStatus();
        String newStatus = req.getStatus();

        // optional: validate status allowlist
        List<String> allow = List.of("CHO_XAC_NHAN", "DA_DUYET", "TU_CHOI", "DA_HOAN_TIEN", "DA_HUY");
        if (!allow.contains(newStatus))
            throw new RuntimeException("Status không hợp lệ: " + newStatus);

        // HOÀN KHO KHI DUYỆT ĐỔI TRẢ
        if ("DA_DUYET".equals(newStatus) && !"DA_DUYET".equals(oldStatus)) {
            // Chỉ hoàn kho khi chuyển sang DA_DUYET
            for (ReturnRequestItem item : rr.getItems()) {
                if (item.getOrderItem() != null && item.getOrderItem().getVariant() != null) {
                    ProductVariant variant = item.getOrderItem().getVariant();
                    int returnQty = item.getQuantity() != null ? item.getQuantity() : 0;

                    // Cộng lại kho
                    variant.setStock(variant.getStock() + returnQty);
                    productVariantRepository.save(variant);
                }
            }
        }

        // ✅ HOÀN KHO KHI TỪ CHỐI (nếu đã duyệt rồi thì không cần)
        if ("TU_CHOI".equals(newStatus) && "DA_DUYET".equals(oldStatus)) {
            // Nếu đã duyệt rồi mà từ chối -> trừ lại stock (đã cộng ở trên)
            for (ReturnRequestItem item : rr.getItems()) {
                if (item.getOrderItem() != null && item.getOrderItem().getVariant() != null) {
                    ProductVariant variant = item.getOrderItem().getVariant();
                    int returnQty = item.getQuantity() != null ? item.getQuantity() : 0;

                    variant.setStock(variant.getStock() - returnQty);
                    productVariantRepository.save(variant);
                }
            }
        }

        // ✅ HOÀN TIỀN KHI CHUYỂN SANG DA_HOAN_TIEN
        if ("DA_HOAN_TIEN".equals(newStatus)) {
            // Kiểm tra đơn hàng đã thanh toán chưa
            if (rr.getOrder() != null && Boolean.TRUE.equals(rr.getOrder().getIsPaid())) {
                // TODO: Tích hợp payment gateway để hoàn tiền thực tế
                // Ví dụ: VNPay refund API, MoMo refund API

                // Hiện tại chỉ log hoặc lưu vào bảng refund_transaction (nếu có)
                System.out.println("Hoàn tiền cho đơn hàng: " + rr.getOrder().getId()
                        + ", Số tiền: " + calculateRefundAmount(rr));
            }
        }

        rr.setStatus(newStatus);
        repo.save(rr);
    }

    private Double calculateRefundAmount(ReturnRequest rr) {
        double refundAmount = 0.0;
        if (rr.getOrder() != null && rr.getItems() != null) {
            for (ReturnRequestItem item : rr.getItems()) {
                if (item.getOrderItem() != null) {
                    OrderItem orderItem = item.getOrderItem();
                    int qty = item.getQuantity() != null ? item.getQuantity() : 0;
                    double unitPrice = orderItem.getUnitPrice() != null ? orderItem.getUnitPrice() : 0.0;
                    double discount = orderItem.getDiscountAmount() != null ? orderItem.getDiscountAmount() : 0.0;

                    // Tính tiền hoàn = (unitPrice * qty) - discount
                    refundAmount += (unitPrice * qty) - discount;
                }
            }
        }
        return refundAmount;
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
