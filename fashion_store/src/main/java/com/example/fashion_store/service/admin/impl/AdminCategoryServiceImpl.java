package com.example.fashion_store.service.admin.impl;

import com.example.fashion_store.dto.admin.category.AdminCategoryRequest;
import com.example.fashion_store.dto.admin.category.AdminCategoryResponse;
import com.example.fashion_store.entity.Category;
import com.example.fashion_store.repository.CategoryRepository;
import com.example.fashion_store.repository.ProductRepository;
import com.example.fashion_store.service.admin.AdminCategoryService;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.Locale;
import java.util.stream.Collectors;

@Service
public class AdminCategoryServiceImpl implements AdminCategoryService {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;

    public AdminCategoryServiceImpl(CategoryRepository categoryRepository,
            ProductRepository productRepository) {
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
    }

    @Override
    public List<AdminCategoryResponse> getAll(String gender) {
        List<Category> list;

        if (StringUtils.hasText(gender) && !"ALL".equalsIgnoreCase(gender)) {

            list = categoryRepository.findAll().stream()
                    .filter(c -> gender.equalsIgnoreCase(c.getGender()))
                    .toList();
        } else {
            list = categoryRepository.findAll();
        }

        return list.stream().map(this::toDto).collect(Collectors.toList());
    }

    @Override
    public AdminCategoryResponse create(AdminCategoryRequest request) {
        validateRequest(request);

        String name = normalizeName(request.getName());
        String gender = normalizeGender(request.getGender());

        if (categoryRepository.existsByNameAndGender(name, gender)) {
            throw new RuntimeException("Danh mục đã tồn tại (trùng tên + giới tính).");
        }

        Category c = new Category();
        c.setName(name);
        c.setGender(gender);

        Category saved = categoryRepository.save(c);
        return toDto(saved);
    }

    @Override
    public AdminCategoryResponse update(Integer id, AdminCategoryRequest request) {
        validateRequest(request);

        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy danh mục."));

        String name = normalizeName(request.getName());
        String gender = normalizeGender(request.getGender());

        // Check trùng (nhưng loại trừ chính nó)
        categoryRepository.findByNameAndGender(name, gender).ifPresent(exist -> {
            if (!exist.getId().equals(id)) {
                throw new RuntimeException("Danh mục đã tồn tại (trùng tên + giới tính).");
            }
        });

        category.setName(name);
        category.setGender(gender);

        Category saved = categoryRepository.save(category);
        return toDto(saved);
    }

    @Override
    public void delete(Integer id) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy danh mục."));

        // Không cho xóa nếu đang có sản phẩm thuộc danh mục
        long used = productRepository.countByCategoryId(id);
        if (used > 0) {
            throw new RuntimeException("Không thể xóa: Danh mục đang có " + used + " sản phẩm.");
        }

        categoryRepository.delete(category);
    }

    // ===================== HELPERS =====================

    private void validateRequest(AdminCategoryRequest request) {
        if (request == null)
            throw new RuntimeException("Dữ liệu không hợp lệ.");
        if (!StringUtils.hasText(request.getName()))
            throw new RuntimeException("Tên danh mục không được để trống.");
        if (!StringUtils.hasText(request.getGender()))
            throw new RuntimeException("Giới tính danh mục không được để trống.");

        String g = request.getGender().trim();
        if (!g.equalsIgnoreCase("Nam") && !g.equalsIgnoreCase("Nu")) {
            throw new RuntimeException("Gender chỉ được phép: Nam hoặc Nu.");
        }
    }

    private String normalizeName(String name) {
        return name.trim().replaceAll("\\s+", " ");
    }

    private String normalizeGender(String gender) {
        String g = gender.trim().toLowerCase(Locale.ROOT);
        if (g.equals("nam"))
            return "Nam";
        if (g.equals("nu") || g.equals("nữ"))
            return "Nu";
        return gender.trim();
    }

    private AdminCategoryResponse toDto(Category c) {
        AdminCategoryResponse dto = new AdminCategoryResponse();
        dto.setId(c.getId());
        dto.setName(c.getName());
        dto.setGender(c.getGender());

        long total = productRepository.countByCategoryId(c.getId());

        dto.setTotalProducts(total);
        return dto;
    }
}
