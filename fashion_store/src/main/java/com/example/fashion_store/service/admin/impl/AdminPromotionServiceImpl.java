package com.example.fashion_store.service.admin.impl;

import com.example.fashion_store.dto.admin.promotions.AssignPromotionRequest;
import com.example.fashion_store.dto.admin.promotions.PromotionResponse;
import com.example.fashion_store.dto.admin.promotions.PromotionUpsertRequest;
import com.example.fashion_store.dto.promotion.PromotionValidateResponse;
import com.example.fashion_store.entity.Product;
import com.example.fashion_store.entity.Promotion;
import com.example.fashion_store.repository.ProductRepository;
import com.example.fashion_store.repository.PromotionRepository;
import com.example.fashion_store.service.admin.AdminPromotionService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AdminPromotionServiceImpl implements AdminPromotionService {

    private final PromotionRepository promotionRepo;
    private final ProductRepository productRepo;

    public AdminPromotionServiceImpl(PromotionRepository promotionRepo, ProductRepository productRepo) {
        this.promotionRepo = promotionRepo;
        this.productRepo = productRepo;
    }

    private PromotionResponse toRes(Promotion p) {
        return new PromotionResponse(
                p.getId(),
                p.getName(),
                p.getDescription(),
                p.getDiscountType(),
                p.getPromotionType(),
                p.getDiscountValue(),
                p.getStartAt(),
                p.getEndAt(),
                p.getStatus()
        );
    }

    @Override
    public List<PromotionResponse> list() {
        return promotionRepo.findByDeletedFalseOrderByIdDesc()
                .stream().map(this::toRes).toList();
    }

    @Override
    public PromotionResponse detail(Integer id) {
        Promotion p = promotionRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Promotion not found: " + id));
        if (p.isDeleted()) throw new RuntimeException("Promotion is deleted: " + id);
        return toRes(p);
    }

    @Override
    @Transactional
    public PromotionResponse create(PromotionUpsertRequest req) {
        validate(req);

        Promotion p = new Promotion();
        apply(p, req);
        p.setDeleted(false);

        if (p.getStatus() == null || p.getStatus().isBlank()) p.setStatus("INACTIVE");

        return toRes(promotionRepo.save(p));
    }

    @Override
    @Transactional
    public PromotionResponse update(Integer id, PromotionUpsertRequest req) {
        validate(req);

        Promotion p = promotionRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Promotion not found: " + id));
        if (p.isDeleted()) throw new RuntimeException("Promotion is deleted: " + id);

        apply(p, req);
        return toRes(promotionRepo.save(p));
    }

    @Override
    @Transactional
    public void softDelete(Integer id) {
        Promotion p = promotionRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Promotion not found: " + id));

        p.setDeleted(true);
        promotionRepo.save(p);
    }

    @Override
    @Transactional
    public void assignToProduct(Integer productId, AssignPromotionRequest req) {
        Product product = productRepo.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found: " + productId));

        if (req == null || req.getPromotionId() == null) {
            product.setPromotion(null);
            productRepo.save(product);
            return;
        }

        Promotion promotion = promotionRepo.findById(req.getPromotionId())
                .orElseThrow(() -> new RuntimeException("Promotion not found: " + req.getPromotionId()));
        if (promotion.isDeleted()) throw new RuntimeException("Promotion is deleted: " + req.getPromotionId());

        product.setPromotion(promotion);
        productRepo.save(product);
    }

    private void apply(Promotion p, PromotionUpsertRequest req) {
        p.setName(req.getName());
        p.setDescription(req.getDescription());
        p.setDiscountType(req.getDiscountType());
        p.setPromotionType(req.getPromotionType());
        p.setDiscountValue(req.getDiscountValue());
        p.setStartAt(req.getStartAt());
        p.setEndAt(req.getEndAt());
        p.setStatus(req.getStatus());
    }

    private void validate(PromotionUpsertRequest req) {
        if (req == null) throw new RuntimeException("Request is null");
        if (req.getName() == null || req.getName().isBlank()) throw new RuntimeException("Name is required");

        String discountType = req.getDiscountType() == null ? "" : req.getDiscountType().trim().toUpperCase();
        String promotionType = req.getPromotionType() == null ? "" : req.getPromotionType().trim().toUpperCase();
        String status = req.getStatus() == null ? "" : req.getStatus().trim().toUpperCase();

        if (!discountType.equals("PERCENT") && !discountType.equals("AMOUNT"))
            throw new RuntimeException("discountType must be PERCENT or AMOUNT");

        if (!promotionType.equals("PRODUCT") && !promotionType.equals("ORDER"))
            throw new RuntimeException("promotionType must be PRODUCT or ORDER");

        if (!status.isBlank() && !status.equals("ACTIVE") && !status.equals("INACTIVE") && !status.equals("EXPIRED"))
            throw new RuntimeException("status must be ACTIVE/INACTIVE/EXPIRED");

        if (req.getDiscountValue() == null || req.getDiscountValue() <= 0)
            throw new RuntimeException("discountValue must be > 0");

        if (discountType.equals("PERCENT") && req.getDiscountValue() > 100)
            throw new RuntimeException("Percent cannot be > 100");

        if (req.getStartAt() != null && req.getEndAt() != null && req.getEndAt().isBefore(req.getStartAt()))
            throw new RuntimeException("endAt must be after startAt");
    }


    @Override
    @Transactional(readOnly = true)
    public PromotionValidateResponse validatePromotionCode(String code) {
        if (code == null || code.isBlank()) {
            throw new RuntimeException("Mã khuyến mãi không được để trống");
        }

        String normalized = code.trim();

        Promotion promotion = promotionRepo.findByNameIgnoreCaseAndDeletedFalse(normalized)
                .orElseThrow(() -> new RuntimeException("Mã khuyến mãi không tồn tại: " + normalized));

        if (promotion.isDeleted()) {
            throw new RuntimeException("Mã khuyến mãi đã bị xóa");
        }

        // ACTIVE + thời gian
        LocalDateTime now = LocalDateTime.now();

        // nếu bạn muốn auto EXPIRED theo thời gian, làm như này:
        if (promotion.getEndAt() != null && now.isAfter(promotion.getEndAt())) {
            throw new RuntimeException("Mã khuyến mãi đã hết hạn");
        }
        if (promotion.getStartAt() != null && now.isBefore(promotion.getStartAt())) {
            throw new RuntimeException("Mã khuyến mãi chưa có hiệu lực");
        }

        if (!"ACTIVE".equalsIgnoreCase(promotion.getStatus())) {
            throw new RuntimeException("Mã khuyến mãi không hoạt động");
        }

        // validate discountType/value
        String type = promotion.getDiscountType() == null ? "" : promotion.getDiscountType().trim().toUpperCase();
        Double value = promotion.getDiscountValue();
        if (value == null || value <= 0) throw new RuntimeException("Khuyến mãi không hợp lệ");

        if ("PERCENT".equals(type) && value > 100) {
            throw new RuntimeException("Giảm theo % không được vượt quá 100%");
        }
        if (!"PERCENT".equals(type) && !"AMOUNT".equals(type)) {
            throw new RuntimeException("Hình thức giảm không hợp lệ (PERCENT/AMOUNT)");
        }

        return new PromotionValidateResponse(
                promotion.getId(),
                promotion.getName(),
                type,
                value,
                promotion.getPromotionType(), // PRODUCT/ORDER
                promotion.getStatus(),
                promotion.getStartAt(),
                promotion.getEndAt()
        );
    }
}