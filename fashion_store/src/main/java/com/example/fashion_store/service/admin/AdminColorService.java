package com.example.fashion_store.service.admin;

import com.example.fashion_store.dto.admin.color.AdminColorRequest;
import com.example.fashion_store.dto.admin.color.AdminColorResponse;

import java.util.List;

public interface AdminColorService {
    List<AdminColorResponse> getAll();
    AdminColorResponse create(AdminColorRequest req);
    AdminColorResponse update(Integer id, AdminColorRequest req);
    void delete(Integer id);
}
