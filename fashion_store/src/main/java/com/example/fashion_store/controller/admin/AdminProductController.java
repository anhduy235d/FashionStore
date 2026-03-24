package com.example.fashion_store.controller.admin;

import com.example.fashion_store.dto.admin.product.*;
import com.example.fashion_store.service.admin.AdminProductService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/products")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class AdminProductController {

    private final AdminProductService adminProductService;

    public AdminProductController(AdminProductService adminProductService) {
        this.adminProductService = adminProductService;
    }

    @GetMapping
    public List<AdminProductResponse> getAll() {
        return adminProductService.getAll();
    }

    @GetMapping("/{id}")
    public AdminProductResponse getById(@PathVariable Integer id) {
        return adminProductService.getById(id);
    }

    @PostMapping
    public AdminProductResponse create(@RequestBody AdminProductCreateRequest request) {
        return adminProductService.create(request);
    }

    @PutMapping("/{id}")
    public AdminProductResponse update(@PathVariable Integer id,
                                       @RequestBody AdminProductUpdateRequest request) {
        return adminProductService.update(id, request);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        adminProductService.delete(id);
    }
}
