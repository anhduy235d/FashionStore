package com.example.fashion_store.service.admin;

import com.example.fashion_store.dto.admin.size.AdminSizeRequest;
import com.example.fashion_store.dto.admin.size.AdminSizeResponse;

import java.util.List;

public interface AdminSizeService {
    List<AdminSizeResponse> getAll();
    AdminSizeResponse create(AdminSizeRequest req);
    AdminSizeResponse update(Integer id, AdminSizeRequest req);
    void delete(Integer id);
}
