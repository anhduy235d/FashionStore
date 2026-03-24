package com.example.fashion_store.controller.admin;

import com.example.fashion_store.dto.admin.category.AdminCategoryRequest;
import com.example.fashion_store.dto.admin.category.AdminCategoryResponse;
import com.example.fashion_store.service.admin.AdminCategoryService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/categories")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class AdminCategoryController {

    private final AdminCategoryService adminCategoryService;

    public AdminCategoryController(AdminCategoryService adminCategoryService) {
        this.adminCategoryService = adminCategoryService;
    }

    // GET /api/admin/categories?gender=Nam|Nu|ALL
    @GetMapping
    public List<AdminCategoryResponse> getAll(
            @RequestParam(required = false, defaultValue = "ALL") String gender
    ) {
        return adminCategoryService.getAll(gender);
    }

    // POST /api/admin/categories
    @PostMapping
    public AdminCategoryResponse create(@RequestBody AdminCategoryRequest request) {
        return adminCategoryService.create(request);
    }

    // PUT /api/admin/categories/{id}
    @PutMapping("/{id}")
    public AdminCategoryResponse update(
            @PathVariable Integer id,
            @RequestBody AdminCategoryRequest request
    ) {
        return adminCategoryService.update(id, request);
    }

    // DELETE /api/admin/categories/{id}
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        adminCategoryService.delete(id);
    }
}
