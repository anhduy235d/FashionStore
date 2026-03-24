package com.example.fashion_store.service.admin.impl;

import com.example.fashion_store.dto.admin.color.AdminColorRequest;
import com.example.fashion_store.dto.admin.color.AdminColorResponse;
import com.example.fashion_store.entity.Color;
import com.example.fashion_store.repository.ColorRepository;
import com.example.fashion_store.service.admin.AdminColorService;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.Locale;

@Service
public class AdminColorServiceImpl implements AdminColorService {

    private final ColorRepository colorRepository;

    public AdminColorServiceImpl(ColorRepository colorRepository) {
        this.colorRepository = colorRepository;
    }

    @Override
    public List<AdminColorResponse> getAll() {
        return colorRepository.findAll()
                .stream()
                .map(this::toDto)
                .toList();
    }

    @Override
    public AdminColorResponse create(AdminColorRequest req) {
        validate(req);

        String name = normalizeName(req.getName());
        String code = normalizeColorCode(req.getColorCode());

        // Check trùng theo tên (ignore case)
        if (colorRepository.existsByNameIgnoreCase(name)) {
            throw new RuntimeException("Màu đã tồn tại (trùng tên).");
        }

        Color c = new Color();
        c.setName(name);
        c.setColorCode(code);
        Color saved = colorRepository.save(c);
        return toDto(saved);
    }

    @Override
    public AdminColorResponse update(Integer id, AdminColorRequest req) {
        validate(req);

        Color c = colorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy màu."));

        String name = normalizeName(req.getName());
        String code = normalizeColorCode(req.getColorCode());

        // Check trùng tên nhưng loại trừ chính nó
        colorRepository.findByNameIgnoreCase(name).ifPresent(exist -> {
            if (!exist.getId().equals(id)) {
                throw new RuntimeException("Màu đã tồn tại (trùng tên).");
            }
        });

        c.setName(name);
        c.setColorCode(code);

        Color saved = colorRepository.save(c);
        return toDto(saved);
    }

    @Override
    public void delete(Integer id) {
        Color c = colorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy màu."));
        colorRepository.delete(c);
    }

    // ===================== HELPERS =====================

    private void validate(AdminColorRequest req) {
        if (req == null) throw new RuntimeException("Dữ liệu không hợp lệ.");

        if (!StringUtils.hasText(req.getName())) {
            throw new RuntimeException("Tên màu không được để trống.");
        }

        if (!StringUtils.hasText(req.getColorCode())) {
            throw new RuntimeException("Color code không được để trống.");
        }

        String code = req.getColorCode().trim();
        // chấp nhận #RGB hoặc #RRGGBB
        if (!code.matches("^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$")) {
            throw new RuntimeException("Color code không hợp lệ. Ví dụ đúng: #000 hoặc #000000");
        }
    }

    private String normalizeName(String name) {
        return name.trim().replaceAll("\\s+", " ");
    }

    private String normalizeColorCode(String code) {
        // lưu dạng uppercase cho đồng nhất (#FF00AA)
        return code.trim().toUpperCase(Locale.ROOT);
    }

    private AdminColorResponse toDto(Color c) {
        AdminColorResponse dto = new AdminColorResponse();
        dto.setId(c.getId());
        dto.setName(c.getName());
        dto.setColorCode(c.getColorCode());
        return dto;
    }
}
