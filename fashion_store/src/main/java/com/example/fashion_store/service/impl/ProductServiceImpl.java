package com.example.fashion_store.service.impl;

import com.example.fashion_store.dto.product.ProductColorOption;
import com.example.fashion_store.dto.product.ProductDetailResponse;
import com.example.fashion_store.dto.product.ProductSizeOption;
import com.example.fashion_store.entity.Category;
import com.example.fashion_store.entity.Product;
import com.example.fashion_store.entity.ProductVariant;
import com.example.fashion_store.repository.ProductRepository;
import com.example.fashion_store.repository.ProductVariantRepository;
import com.example.fashion_store.service.ProductService;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final ProductVariantRepository productVariantRepository;

    public ProductServiceImpl(ProductRepository productRepository,
                              ProductVariantRepository productVariantRepository) {
        this.productRepository = productRepository;
        this.productVariantRepository = productVariantRepository;
    }
    @Override
    public List<ProductDetailResponse> searchProducts(String keyword,
                                                      Integer categoryId,
                                                      String gender) {

        // Chuẩn hóa tham số: chuỗi rỗng -> null
        if (keyword != null && keyword.trim().isEmpty()) {
            keyword = null;
        }
        if (gender != null && gender.trim().isEmpty()) {
            gender = null;
        }

        List<Product> products = productRepository.searchProducts(keyword, gender, categoryId);

        // Chỉ lấy sản phẩm không xóa, đang hiển thị
        return products.stream()
                .filter(p -> !p.isDeleted() && p.isVisible())
                .map(this::toDetailDto)
                .collect(Collectors.toList());
    }

    /*Lấy chi tiết 1 sản phẩm ).*/
    @Override
    public ProductDetailResponse getProductById(Integer id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy sản phẩm"));

        if (product.isDeleted() || !product.isVisible()) {
            throw new RuntimeException("Sản phẩm không khả dụng");
        }

        return toDetailDto(product);
    }

    /*Map Entity -> DTO chi tiết (cơ bản + colors/sizes)*/
    private ProductDetailResponse toDetailDto(Product p) {
        ProductDetailResponse dto = new ProductDetailResponse();
        dto.setId(p.getId());
        dto.setName(p.getName());
        dto.setBasePrice(p.getBasePrice());
        dto.setImageUrl(p.getImageUrl());
        dto.setDescription(p.getDescription());

        Category c = p.getCategory();
        if (c != null) {
            dto.setCategoryName(c.getName());
            dto.setGender(c.getGender());
        }

        // Build list màu + size từ bảng chi_tiet_san_pham
        dto.setColors(buildColorOptions(p));

        return dto;
    }
    private List<ProductColorOption> buildColorOptions(Product product) {
        List<ProductVariant> variants = productVariantRepository.findByProduct_Id(product.getId());
        if (variants == null || variants.isEmpty()) {
            return Collections.emptyList();
        }

        // Nhóm theo colorId
        Map<Integer, List<ProductVariant>> byColor = variants.stream()
                .filter(v -> v.getColor() != null)
                .collect(Collectors.groupingBy(v -> v.getColor().getId()));

        List<ProductColorOption> colorOptions = new ArrayList<>();

        for (Map.Entry<Integer, List<ProductVariant>> entry : byColor.entrySet()) {
            List<ProductVariant> colorVariants = entry.getValue();
            ProductVariant first = colorVariants.get(0);

            ProductColorOption colorDto = new ProductColorOption();
            colorDto.setColorId(first.getColor().getId());
            colorDto.setColorName(first.getColor().getName());
            colorDto.setColorCode(first.getColor().getColorCode());

            // Ưu tiên ảnh từ ProductColor, sau đó variant, sau đó ảnh product
            String img;
            if (first.getProductColor() != null &&
                    first.getProductColor().getImageUrl() != null) {
                img = first.getProductColor().getImageUrl();
            } else if (first.getImageUrl() != null) {
                img = first.getImageUrl();
            } else {
                img = product.getImageUrl();
            }
            colorDto.setImageUrl(img);

            // Build list size cho màu này
            List<ProductSizeOption> sizeOptions = new ArrayList<>();
            for (ProductVariant v : colorVariants) {
                if (v.getSize() == null) continue;

                ProductSizeOption sDto = new ProductSizeOption();
                sDto.setVariantId(v.getId());
                sDto.setSizeId(v.getSize().getId());
                sDto.setSizeName(v.getSize().getName());
                sDto.setStock(v.getStock());

                double finalPrice = product.getBasePrice() + v.getExtraPrice();
                sDto.setFinalPrice(finalPrice);

                sizeOptions.add(sDto);
            }

            // Sort size (theo tên S/M/L/XL, ...)
            sizeOptions.sort(Comparator.comparing(ProductSizeOption::getSizeName));
            colorDto.setSizes(sizeOptions);

            colorOptions.add(colorDto);
        }

        return colorOptions;
    }
}
