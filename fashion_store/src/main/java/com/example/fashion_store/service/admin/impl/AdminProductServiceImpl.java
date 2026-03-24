package com.example.fashion_store.service.admin.impl;

import com.example.fashion_store.dto.admin.product.*;
import com.example.fashion_store.entity.*;
import com.example.fashion_store.repository.*;
import com.example.fashion_store.service.admin.AdminProductService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional
public class AdminProductServiceImpl implements AdminProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final ProductVariantRepository variantRepository;
    private final ProductColorRepository productColorRepository;
    private final ColorRepository colorRepository;
    private final SizeRepository sizeRepository;

    public AdminProductServiceImpl(
            ProductRepository productRepository,
            CategoryRepository categoryRepository,
            ProductVariantRepository variantRepository,
            ProductColorRepository productColorRepository,
            ColorRepository colorRepository,
            SizeRepository sizeRepository
    ) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.variantRepository = variantRepository;
        this.productColorRepository = productColorRepository;
        this.colorRepository = colorRepository;
        this.sizeRepository = sizeRepository;
    }

    @Override
    public List<AdminProductResponse> getAll() {
        return productRepository.findAll().stream()
                .filter(p -> !p.isDeleted())
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public AdminProductResponse getById(Integer id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy sản phẩm"));
        return toResponse(product);
    }

    @Override
    public AdminProductResponse create(AdminProductCreateRequest request) {
        validateCreate(request);

        Product product = new Product();
        product.setName(request.getName().trim());
        product.setDescription(request.getDescription());
        product.setBasePrice(request.getBasePrice());
        product.setVisible(Boolean.TRUE.equals(request.getVisible()));
        product.setWeight(request.getWeight()); // ✅ bắt buộc (DB not null)
        product.setDeleted(false);

        LocalDateTime now = LocalDateTime.now();
        product.setCreatedAt(now);
        product.setUpdatedAt(now);

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Danh mục không tồn tại"));
        product.setCategory(category);

        // ✅ set imageUrl cho product:
        String productImage = pickProductImage(request.getImageUrl(), request.getVariants());
        product.setImageUrl(productImage);

        productRepository.save(product);

        // ✅ lưu variants + productColor
        saveVariants(product, request.getVariants());

        return toResponse(product);
    }

    @Override
    public AdminProductResponse update(Integer id, AdminProductUpdateRequest request) {
        validateUpdate(request);

        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy sản phẩm"));

        product.setName(request.getName().trim());
        product.setDescription(request.getDescription());
        product.setBasePrice(request.getBasePrice());
        product.setVisible(Boolean.TRUE.equals(request.getVisible()));
        product.setWeight(request.getWeight());
        product.setUpdatedAt(LocalDateTime.now());

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Danh mục không tồn tại"));
        product.setCategory(category);

        // ✅ update imageUrl:
        // - Nếu request có imageUrl -> set theo request
        // - Nếu request null/blank -> GIỮ ẢNH CŨ
        if (StringUtils.hasText(request.getImageUrl())) {
            product.setImageUrl(request.getImageUrl().trim());
        } else if (!StringUtils.hasText(product.getImageUrl())) {
            // product đang chưa có ảnh thì lấy từ variants
            String fromVariants = pickProductImage(null, request.getVariants());
            product.setImageUrl(fromVariants);
        }

        // ✅ Xóa dữ liệu cũ theo product để update lại sạch
        variantRepository.deleteByProduct_Id(product.getId());
        productColorRepository.deleteByProduct_Id(product.getId());

        saveVariants(product, request.getVariants());

        // save lại product (vì có thể đổi image/category...)
        productRepository.save(product);

        return toResponse(product);
    }

    @Override
    public void delete(Integer id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy sản phẩm"));
        product.setDeleted(true);
        product.setUpdatedAt(LocalDateTime.now());
        productRepository.save(product);
    }

    // ===================== VALIDATE =====================

    private void validateCreate(AdminProductCreateRequest r) {
        if (r == null) throw new RuntimeException("Dữ liệu không hợp lệ");
        if (!StringUtils.hasText(r.getName())) throw new RuntimeException("Tên sản phẩm không được rỗng");
        if (r.getBasePrice() == null || r.getBasePrice() < 0) throw new RuntimeException("Giá gốc không hợp lệ");
        if (r.getCategoryId() == null) throw new RuntimeException("CategoryId không được rỗng");

        // ✅ weight bắt buộc vì DB NOT NULL
        if (r.getWeight() == null || r.getWeight() <= 0) {
            throw new RuntimeException("Weight (trọng lượng) bắt buộc và phải > 0");
        }

        // variants có thể để rỗng tuỳ bạn, nhưng thường admin tạo SP phải có variant:
        if (r.getVariants() == null || r.getVariants().isEmpty()) {
            throw new RuntimeException("Cần ít nhất 1 variant");
        }
    }

    private void validateUpdate(AdminProductUpdateRequest r) {
        if (r == null) throw new RuntimeException("Dữ liệu không hợp lệ");
        if (!StringUtils.hasText(r.getName())) throw new RuntimeException("Tên sản phẩm không được rỗng");
        if (r.getBasePrice() == null || r.getBasePrice() < 0) throw new RuntimeException("Giá gốc không hợp lệ");
        if (r.getCategoryId() == null) throw new RuntimeException("CategoryId không được rỗng");

        if (r.getWeight() == null || r.getWeight() <= 0) {
            throw new RuntimeException("Weight (trọng lượng) bắt buộc và phải > 0");
        }

        if (r.getVariants() == null || r.getVariants().isEmpty()) {
            throw new RuntimeException("Cần ít nhất 1 variant");
        }
    }

    // ===================== VARIANTS =====================

    private void saveVariants(Product product, List<AdminVariantRequest> variants) {
        if (variants == null) return;

        // Chặn trùng (colorId + sizeId)
        Set<String> seen = new HashSet<>();

        for (AdminVariantRequest v : variants) {

            if (v.getColorId() == null) throw new RuntimeException("Variant thiếu colorId");
            if (v.getSizeId() == null) throw new RuntimeException("Variant thiếu sizeId");
            if (v.getStock() == null || v.getStock() < 0) throw new RuntimeException("Stock không hợp lệ");
            if (v.getExtraPrice() == null || v.getExtraPrice() < 0) throw new RuntimeException("ExtraPrice không hợp lệ");

            String key = v.getColorId() + "_" + v.getSizeId();
            if (!seen.add(key)) throw new RuntimeException("Trùng variant (colorId + sizeId): " + key);

            Color color = colorRepository.findById(v.getColorId())
                    .orElseThrow(() -> new RuntimeException("Màu không tồn tại id=" + v.getColorId()));

            Size size = sizeRepository.findById(v.getSizeId())
                    .orElseThrow(() -> new RuntimeException("Size không tồn tại id=" + v.getSizeId()));

            // Tạo / lấy ProductColor theo (productId, colorId)
            ProductColor productColor = productColorRepository
                    .findByProduct_IdAndColor_Id(product.getId(), color.getId())
                    .orElseGet(() -> {
                        ProductColor pc = new ProductColor();
                        pc.setProduct(product);
                        pc.setColor(color);

                        // ảnh theo màu: ưu tiên ảnh variant
                        if (StringUtils.hasText(v.getImageUrl())) {
                            pc.setImageUrl(v.getImageUrl().trim());
                        }
                        return productColorRepository.save(pc);
                    });

            // Nếu đã có ProductColor mà chưa có ảnh -> set ảnh theo variant
            if (StringUtils.hasText(v.getImageUrl()) && !StringUtils.hasText(productColor.getImageUrl())) {
                productColor.setImageUrl(v.getImageUrl().trim());
                productColorRepository.save(productColor);
            }

            ProductVariant variant = new ProductVariant();
            variant.setProduct(product);
            variant.setColor(color);
            variant.setSize(size);
            variant.setProductColor(productColor); // ✅ bắt buộc đúng schema của bạn
            variant.setExtraPrice(v.getExtraPrice());
            variant.setStock(v.getStock());
            variant.setImageUrl(v.getImageUrl());

            variantRepository.save(variant);
        }
    }

    // ===================== RESPONSE =====================

    private AdminProductResponse toResponse(Product p) {
        AdminProductResponse res = new AdminProductResponse();
        res.setId(p.getId());
        res.setName(p.getName());
        res.setDescription(p.getDescription());
        res.setBasePrice(p.getBasePrice());
        res.setWeight(p.getWeight());
        res.setImageUrl(p.getImageUrl());
        res.setVisible(p.isVisible());

        if (p.getCategory() != null) {
            res.setCategoryId(p.getCategory().getId());
            res.setCategoryName(p.getCategory().getName());
        }

        res.setVariants(
                variantRepository.findByProduct_IdOrderByIdAsc(p.getId())
                        .stream()
                        .map(v -> {
                            AdminVariantResponse vr = new AdminVariantResponse();
                            vr.setVariantId(v.getId());

                            vr.setProductId(p.getId());
                            vr.setProductName(p.getName());

                            if (v.getColor() != null) {
                                vr.setColorId(v.getColor().getId());
                                vr.setColorName(v.getColor().getName());
                                vr.setColorCode(v.getColor().getColorCode());
                            }

                            if (v.getSize() != null) {
                                vr.setSizeId(v.getSize().getId());
                                vr.setSizeName(v.getSize().getName());
                            }

                            vr.setExtraPrice(v.getExtraPrice());
                            vr.setStock(v.getStock());
                            vr.setImageUrl(v.getImageUrl());
                            return vr;
                        })
                        .collect(java.util.stream.Collectors.toList())
        );

        return res;
    }

    // ===================== IMAGE PICKER =====================

    private String pickProductImage(String reqImageUrl, List<AdminVariantRequest> variants) {
        if (StringUtils.hasText(reqImageUrl)) return reqImageUrl.trim();

        if (variants != null && !variants.isEmpty()) {
            for (AdminVariantRequest v : variants) {
                if (v != null && StringUtils.hasText(v.getImageUrl())) {
                    return v.getImageUrl().trim();
                }
            }
        }
        return null;
    }
}
