package com.example.fashion_store.service.admin.impl;

import com.example.fashion_store.dto.admin.size.AdminSizeRequest;
import com.example.fashion_store.dto.admin.size.AdminSizeResponse;
import com.example.fashion_store.entity.Size;
import com.example.fashion_store.repository.SizeRepository;
import com.example.fashion_store.service.admin.AdminSizeService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class AdminSizeServiceImpl implements AdminSizeService {

    private final SizeRepository sizeRepository;

    public AdminSizeServiceImpl(SizeRepository sizeRepository) {
        this.sizeRepository = sizeRepository;
    }

    @Override
    public List<AdminSizeResponse> getAll() {
        return sizeRepository.findAll().stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public AdminSizeResponse create(AdminSizeRequest req) {
        validate(req);
        String name = req.getName().trim();

        if (sizeRepository.existsByNameIgnoreCase(name)) {
            throw new RuntimeException("Size đã tồn tại");
        }

        Size s = new Size();
        s.setName(name);

        return toDto(sizeRepository.save(s));
    }

    @Override
    public AdminSizeResponse update(Integer id, AdminSizeRequest req) {
        validate(req);

        Size s = sizeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy size"));

        String name = req.getName().trim();

        sizeRepository.findByNameIgnoreCase(name).ifPresent(exist -> {
            if (!exist.getId().equals(id)) throw new RuntimeException("Size đã tồn tại");
        });

        s.setName(name);
        return toDto(sizeRepository.save(s));
    }

    @Override
    public void delete(Integer id) {
        Size s = sizeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy size"));
        sizeRepository.delete(s);
    }

    private void validate(AdminSizeRequest req) {
        if (req == null) throw new RuntimeException("Dữ liệu không hợp lệ");
        if (!StringUtils.hasText(req.getName())) throw new RuntimeException("Tên size không được rỗng");
    }

    private AdminSizeResponse toDto(Size s) {
        AdminSizeResponse dto = new AdminSizeResponse();
        dto.setId(s.getId());
        dto.setName(s.getName());
        return dto;
    }
}
