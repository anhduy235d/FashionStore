package com.example.fashion_store.service.admin.impl;

import com.example.fashion_store.dto.admin.product.AdminVariantResponse;
import com.example.fashion_store.dto.admin.product.AdminVariantUpdateRequest;
import com.example.fashion_store.entity.ProductColor;
import com.example.fashion_store.entity.ProductVariant;
import com.example.fashion_store.repository.ProductColorRepository;
import com.example.fashion_store.repository.ProductVariantRepository;
import com.example.fashion_store.service.admin.AdminVariantService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class AdminVariantServiceImpl implements AdminVariantService {

    private final ProductVariantRepository variantRepository;
    private final ProductColorRepository productColorRepository;

    public AdminVariantServiceImpl(ProductVariantRepository variantRepository,
                                   ProductColorRepository productColorRepository) {
        this.variantRepository = variantRepository;
        this.productColorRepository = productColorRepository;
    }

    @Override
    public List<AdminVariantResponse> listByProduct(Integer productId) {
        return variantRepository.findByProduct_IdOrderByIdAsc(productId)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public AdminVariantResponse update(Integer variantId, AdminVariantUpdateRequest request) {
        ProductVariant v = variantRepository.findById(variantId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy variant id=" + variantId));

        if (request == null) throw new RuntimeException("Dữ liệu không hợp lệ");

        if (request.getStock() != null) {
            if (request.getStock() < 0) throw new RuntimeException("Stock không hợp lệ");
            v.setStock(request.getStock());
        }

        if (request.getExtraPrice() != null) {
            if (request.getExtraPrice() < 0) throw new RuntimeException("ExtraPrice không hợp lệ");
            v.setExtraPrice(request.getExtraPrice());
        }

        // ✅ Update ảnh variant
        if (request.getImageUrl() != null) {
            String img = request.getImageUrl().trim();
            v.setImageUrl(img);
        }

        variantRepository.save(v);

        // ✅ FIX CHUẨN: Đồng bộ ảnh theo màu (ProductColor)
        // Vì Shop đang lấy selectedColor.imageUrl (thường từ ProductColor)
        if (StringUtils.hasText(v.getImageUrl())
                && v.getProduct() != null
                && v.getColor() != null) {

            ProductColor pc = productColorRepository
                    .findByProduct_IdAndColor_Id(v.getProduct().getId(), v.getColor().getId())
                    .orElse(null);

            if (pc != null) {
                pc.setImageUrl(v.getImageUrl());
                productColorRepository.save(pc);
            }
        }

        return toResponse(v);
    }

    private AdminVariantResponse toResponse(ProductVariant v) {
        AdminVariantResponse r = new AdminVariantResponse();
        r.setVariantId(v.getId());

        if (v.getProduct() != null) {
            r.setProductId(v.getProduct().getId());
            r.setProductName(v.getProduct().getName());
        }

        if (v.getColor() != null) {
            r.setColorId(v.getColor().getId());
            r.setColorName(v.getColor().getName());
            r.setColorCode(v.getColor().getColorCode());
        }

        if (v.getSize() != null) {
            r.setSizeId(v.getSize().getId());
            r.setSizeName(v.getSize().getName());
        }

        r.setExtraPrice(v.getExtraPrice());
        r.setStock(v.getStock());
        r.setImageUrl(v.getImageUrl());
        return r;
    }
}
