package com.example.fashion_store.controller.admin;

import com.example.fashion_store.dto.admin.size.AdminSizeRequest;
import com.example.fashion_store.dto.admin.size.AdminSizeResponse;
import com.example.fashion_store.service.admin.AdminSizeService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/sizes")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class AdminSizeController {

    private final AdminSizeService adminSizeService;

    public AdminSizeController(AdminSizeService adminSizeService) {
        this.adminSizeService = adminSizeService;
    }

    @GetMapping
    public List<AdminSizeResponse> getAll() {
        return adminSizeService.getAll();
    }

    @PostMapping
    public AdminSizeResponse create(@RequestBody AdminSizeRequest req) {
        return adminSizeService.create(req);
    }

    @PutMapping("/{id}")
    public AdminSizeResponse update(@PathVariable Integer id, @RequestBody AdminSizeRequest req) {
        return adminSizeService.update(id, req);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        adminSizeService.delete(id);
    }
}
