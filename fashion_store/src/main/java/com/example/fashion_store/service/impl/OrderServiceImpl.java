package com.example.fashion_store.service.impl;

import com.example.fashion_store.dto.order.*;
import com.example.fashion_store.entity.*;
import com.example.fashion_store.repository.*;
import com.example.fashion_store.service.OrderService;
import jakarta.servlet.http.HttpSession;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final KhachHangRepository khachHangRepository;
    private final ProductVariantRepository productVariantRepository;
    private final PaymentMethodRepository paymentMethodRepository;
    private final PromotionRepository promotionRepository;

    public OrderServiceImpl(
            OrderRepository orderRepository,
            CartRepository cartRepository,
            CartItemRepository cartItemRepository,
            KhachHangRepository khachHangRepository,
            ProductVariantRepository productVariantRepository,
            PaymentMethodRepository paymentMethodRepository,
            PromotionRepository promotionRepository
    ) {
        this.orderRepository = orderRepository;
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.khachHangRepository = khachHangRepository;
        this.productVariantRepository = productVariantRepository;
        this.paymentMethodRepository = paymentMethodRepository;
        this.promotionRepository = promotionRepository;
    }

    private KhachHang getCurrentUserOrThrow() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || auth instanceof AnonymousAuthenticationToken) {
            throw new RuntimeException("Bạn chưa đăng nhập");
        }
        String email = auth.getName(); // subject=email
        return khachHangRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // =========================
    // CHECKOUT
    // =========================
    @Override
    @Transactional
    public CheckoutResponse checkout(CheckoutRequest request, HttpSession session) {

        // 1) user + cart DB
        KhachHang current = getCurrentUserOrThrow();

        Cart cart = cartRepository.findByCustomer(current)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy giỏ hàng"));

        if (cart.getItems() == null || cart.getItems().isEmpty()) {
            throw new RuntimeException("Giỏ hàng trống");
        }

        // 2) validate input cơ bản
        if (request.getFullName() == null || request.getFullName().trim().isEmpty()) {
            throw new RuntimeException("Vui lòng nhập tên người nhận");
        }
        if (request.getPhone() == null || request.getPhone().trim().isEmpty()) {
            throw new RuntimeException("Vui lòng nhập số điện thoại người nhận");
        }

        // 3) create order
        Order order = new Order();
        order.setCustomer(current);

        if (request.getPaymentMethodId() != null) {
            PaymentMethod pm = paymentMethodRepository.findById(request.getPaymentMethodId())
                    .orElseThrow(
                            () -> new RuntimeException("PaymentMethod không tồn tại: " + request.getPaymentMethodId()));
            order.setPaymentMethod(pm);
        }

        order.setFullName(request.getFullName());
        order.setReceiverPhone(request.getPhone());
        order.setReceiverEmail(request.getEmail());

        order.setDuong(request.getDuong());
        order.setXa(request.getXa());
        order.setHuyen(request.getHuyen());
        order.setTinh(request.getTinh());

        // Validate và load promotion nếu có
        Promotion appliedPromotion = null;
        if (request.getPromotionCode() != null && !request.getPromotionCode().trim().isEmpty()) {
            appliedPromotion = promotionRepository
                    .findByNameIgnoreCaseAndDeletedFalse(request.getPromotionCode().trim())
                    .orElseThrow(() -> new RuntimeException("Mã khuyến mãi không tồn tại"));

            // Validate promotion
            if (!"ACTIVE".equalsIgnoreCase(appliedPromotion.getStatus())) {
                throw new RuntimeException("Mã khuyến mãi không hoạt động");
            }

            LocalDateTime now = LocalDateTime.now();
            if (appliedPromotion.getStartAt() != null && now.isBefore(appliedPromotion.getStartAt())) {
                throw new RuntimeException("Mã khuyến mãi chưa có hiệu lực");
            }
            if (appliedPromotion.getEndAt() != null && now.isAfter(appliedPromotion.getEndAt())) {
                throw new RuntimeException("Mã khuyến mãi đã hết hạn");
            }
        }

        double totalAmount = 0.0;
        int totalQty = 0;

        List<OrderItem> orderItems = new ArrayList<>();

        // 4) build items từ cart DB
        for (CartItem ci : cart.getItems()) {
            ProductVariant variant = ci.getProductVariant();
            if (variant == null) {
                throw new RuntimeException("CartItem thiếu variant");
            }
            ProductVariant managedVariant = productVariantRepository.findById(variant.getId())
                    .orElseThrow(() -> new RuntimeException("Không tìm thấy variant: " + variant.getId()));

            int buyQty = ci.getQuantity();
            if (buyQty <= 0)
                throw new RuntimeException("Số lượng không hợp lệ");

            if (managedVariant.getStock() < buyQty) {
                throw new RuntimeException("Không đủ tồn kho cho variantId=" + managedVariant.getId()
                        + ". Tồn=" + managedVariant.getStock() + ", mua=" + buyQty);
            }

            Product product = managedVariant.getProduct();
            if (product == null)
                throw new RuntimeException("Variant không có product");

            double base = product.getBasePrice() == null ? 0.0 : product.getBasePrice();
            double extra = managedVariant.getExtraPrice() == null ? 0.0 : managedVariant.getExtraPrice();
            double unitPrice = base + extra;

            // TÍNH DISCOUNT CHO TỪNG ITEM
            double discountAmount = 0.0;

            // Kiểm tra promotion có áp dụng cho product
            if (appliedPromotion != null) {
                if ("PRODUCT".equalsIgnoreCase(appliedPromotion.getPromotionType())) {
                    if (product.getPromotion() != null &&
                            product.getPromotion().getId().equals(appliedPromotion.getId())) {
                        // Tính discount
                        if ("PERCENT".equalsIgnoreCase(appliedPromotion.getDiscountType())) {
                            discountAmount = (unitPrice * buyQty * appliedPromotion.getDiscountValue()) / 100.0;
                        } else {
                            // AMOUNT: giảm cố định cho mỗi item
                            discountAmount = appliedPromotion.getDiscountValue() * buyQty;
                        }
                    }
                }
                // ORDER promotion: tính sau khi có tổng tiền
            }

            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setVariant(managedVariant);
            item.setQuantity(buyQty);
            item.setUnitPrice(unitPrice);
            item.setDiscountAmount(discountAmount);

            orderItems.add(item);

            totalAmount += item.getLineTotal(); // LineTotal
            totalQty += buyQty;

            // trừ tồn kho
            managedVariant.setStock(managedVariant.getStock() - buyQty);
        }

        //  XỬ LÝ ORDER-LEVEL PROMOTION
        if (appliedPromotion != null && "ORDER".equalsIgnoreCase(appliedPromotion.getPromotionType())) {
            double orderDiscount = 0.0;
            if ("PERCENT".equalsIgnoreCase(appliedPromotion.getDiscountType())) {
                orderDiscount = (totalAmount * appliedPromotion.getDiscountValue()) / 100.0;
            } else {
                orderDiscount = appliedPromotion.getDiscountValue();
            }

            if (orderDiscount > 0 && totalAmount > 0) {
                for (OrderItem item : orderItems) {
                    double itemRatio = item.getLineTotal() / totalAmount;
                    double itemDiscount = orderDiscount * itemRatio;
                    item.setDiscountAmount(item.getDiscountAmount() + itemDiscount);
                }
                totalAmount -= orderDiscount;
            }
        }

        double shippingFee = request.getShippingFee() != null
                ? request.getShippingFee()
                : 0.0;
        //set các cột NOT NULL
        order.setTotalAmount(totalAmount);
        order.setShippingFee(shippingFee);
        order.setTotalQuantity(totalQty);

        order.setStatus("CHO_XAC_NHAN");
        order.setIsPaid(false);
        order.setHasReturnRequest(false);

        order.getItems().addAll(orderItems);

        // save order
        Order saved = orderRepository.save(order);

        // clear cart DB
        cartItemRepository.deleteByCartId(cart.getId());
        // optional: để chắc chắn in-memory cũng rỗng
        cart.getItems().clear();

        //  response
        CheckoutResponse res = new CheckoutResponse();
        res.setOrderId(saved.getId());
        res.setStatus(saved.getStatus());
        res.setTotalQuantity(saved.getTotalQuantity());
        res.setTotalAmount(saved.getTotalAmount());
        res.setShippingFee(saved.getShippingFee());
        res.setGrandTotal(saved.getGrandTotal());
        res.setCreatedAt(saved.getCreatedAt());

        List<CheckoutResponse.Item> respItems = new ArrayList<>();
        for (OrderItem it : saved.getItems()) {
            CheckoutResponse.Item ri = new CheckoutResponse.Item();
            ri.setVariantId(it.getVariant().getId());
            ri.setProductId(it.getVariant().getProduct().getId());
            ri.setProductName(it.getVariant().getProduct().getName());
            ri.setColorName(it.getVariant().getColor() != null ? it.getVariant().getColor().getName() : null);
            ri.setSizeName(it.getVariant().getSize() != null ? it.getVariant().getSize().getName() : null);
            ri.setQuantity(it.getQuantity());
            ri.setUnitPrice(it.getUnitPrice());
            ri.setLineTotal(it.getLineTotal());
            respItems.add(ri);
        }
        res.setItems(respItems);

        return res;
    }

    // =========================
    // USER - My Orders
    // =========================
    @Override
    @Transactional(readOnly = true)
    public List<OrderSummaryResponse> myOrders() {
        KhachHang current = getCurrentUserOrThrow();

        List<Order> orders = orderRepository.findByCustomer_IdOrderByCreatedAtDesc(current.getId());
        List<OrderSummaryResponse> res = new ArrayList<>();
        for (Order o : orders)
            res.add(toSummary(o));
        return res;
    }

    @Override
    @Transactional(readOnly = true)
    public OrderDetailResponse getMyOrderDetail(Integer orderId) {
        KhachHang current = getCurrentUserOrThrow();

        Order o = orderRepository.findDetailById(orderId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy đơn hàng"));

        if (o.getCustomer() == null || !o.getCustomer().getId().equals(current.getId())) {
            throw new RuntimeException("Bạn không có quyền xem đơn này");
        }

        return toDetail(o);
    }

    @Override
    @Transactional
    public void cancelMyOrder(Integer orderId) {
        KhachHang current = getCurrentUserOrThrow();

        Order o = orderRepository.findDetailById(orderId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy đơn hàng"));

        if (o.getCustomer() == null || !o.getCustomer().getId().equals(current.getId())) {
            throw new RuntimeException("Bạn không có quyền hủy đơn này");
        }

        if (o.getStatus() == null || !o.getStatus().equals("CHO_XAC_NHAN")) {
            throw new RuntimeException("Đơn không thể hủy ở trạng thái hiện tại: " + o.getStatus());
        }

        // hoàn kho
        for (OrderItem it : o.getItems()) {
            ProductVariant v = it.getVariant();
            v.setStock(v.getStock() + it.getQuantity());
        }

        o.setStatus("DA_HUY");
        orderRepository.save(o);
    }

    // =========================
    // ADMIN
    // =========================
    @Override
    @Transactional(readOnly = true)
    public List<OrderSummaryResponse> adminListOrders() {
        List<Order> orders = orderRepository.findAllByOrderByCreatedAtDesc();
        List<OrderSummaryResponse> res = new ArrayList<>();
        for (Order o : orders)
            res.add(toSummary(o));
        return res;
    }

    @Override
    @Transactional
    public void adminUpdateStatus(Integer orderId, UpdateOrderStatusRequest request) {
        Order o = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy đơn hàng"));

        if (request.getStatus() != null)
            o.setStatus(request.getStatus());
        if (request.getPaid() != null)
            o.setIsPaid(request.getPaid());
        if (request.getHasReturnRequest() != null)
            o.setHasReturnRequest(request.getHasReturnRequest());

        orderRepository.save(o);
    }

    // =========================
    // Mappers
    // =========================
    private OrderSummaryResponse toSummary(Order o) {
        OrderSummaryResponse s = new OrderSummaryResponse();
        s.setOrderId(o.getId());
        s.setStatus(o.getStatus());
        s.setTotalQuantity(o.getTotalQuantity() == null ? 0 : o.getTotalQuantity());
        s.setTotalAmount(o.getTotalAmount() == null ? 0 : o.getTotalAmount());
        s.setShippingFee(o.getShippingFee() == null ? 0 : o.getShippingFee());
        s.setGrandTotal(o.getGrandTotal() == null ? 0 : o.getGrandTotal());
        s.setCreatedAt(o.getCreatedAt());

        s.setReceiverName(o.getFullName());
        s.setReceiverPhone(o.getReceiverPhone());
        s.setReceiverEmail(o.getReceiverEmail());
        return s;
    }

    private OrderDetailResponse toDetail(Order o) {
        OrderDetailResponse d = new OrderDetailResponse();
        d.setOrderId(o.getId());
        d.setStatus(o.getStatus());

        d.setTotalQuantity(o.getTotalQuantity() == null ? 0 : o.getTotalQuantity());
        d.setTotalAmount(o.getTotalAmount() == null ? 0 : o.getTotalAmount());
        d.setShippingFee(o.getShippingFee() == null ? 0 : o.getShippingFee());
        d.setGrandTotal(o.getGrandTotal() == null ? 0 : o.getGrandTotal());

        d.setPaid(Boolean.TRUE.equals(o.getIsPaid()));
        d.setHasReturnRequest(Boolean.TRUE.equals(o.getHasReturnRequest()));

        d.setCreatedAt(o.getCreatedAt());
        d.setUpdatedAt(o.getUpdatedAt());

        // deliveredAt để check đổi trả 7 ngày
        d.setDeliveredAt(o.getDeliveredAt());

        d.setReceiverName(o.getFullName());
        d.setReceiverPhone(o.getReceiverPhone());
        d.setReceiverEmail(o.getReceiverEmail());
        d.setDuong(o.getDuong());
        d.setXa(o.getXa());
        d.setHuyen(o.getHuyen());
        d.setTinh(o.getTinh());

        if (o.getPaymentMethod() != null) {
            d.setPaymentMethodId(o.getPaymentMethod().getId());
            d.setPaymentMethodName(o.getPaymentMethod().getName());
        }

        List<OrderDetailResponse.Item> items = new ArrayList<>();
        if (o.getItems() != null) {
            for (OrderItem it : o.getItems()) {
                OrderDetailResponse.Item ri = new OrderDetailResponse.Item();

                ri.setOrderItemId(it.getId());

                if (it.getVariant() != null) {
                    ri.setVariantId(it.getVariant().getId());

                    if (it.getVariant().getProduct() != null) {
                        ri.setProductId(it.getVariant().getProduct().getId());
                        ri.setProductName(it.getVariant().getProduct().getName());
                    }

                    String imageUrl = null;
                    try {
                        if (it.getVariant().getProductColor() != null
                                && it.getVariant().getProductColor().getImageUrl() != null) {
                            imageUrl = it.getVariant().getProductColor().getImageUrl();
                        } else if (it.getVariant().getImageUrl() != null) {
                            imageUrl = it.getVariant().getImageUrl();
                        } else if (it.getVariant().getProduct() != null) {
                            imageUrl = it.getVariant().getProduct().getImageUrl();
                        }
                    } catch (Exception ignore) {
                    }
                    ri.setImageUrl(imageUrl);

                    ri.setColorName(it.getVariant().getColor() != null ? it.getVariant().getColor().getName() : null);
                    ri.setSizeName(it.getVariant().getSize() != null ? it.getVariant().getSize().getName() : null);
                }

                ri.setQuantity(it.getQuantity() == null ? 0 : it.getQuantity());
                ri.setUnitPrice(it.getUnitPrice() == null ? 0 : it.getUnitPrice());
                ri.setLineTotal(it.getLineTotal() == null ? 0 : it.getLineTotal());

                items.add(ri);
            }
        }
        d.setItems(items);

        return d;
    }
}
