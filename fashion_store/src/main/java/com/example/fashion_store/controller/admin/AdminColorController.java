package com.example.fashion_store.controller.admin;

import com.example.fashion_store.dto.admin.color.AdminColorRequest;
import com.example.fashion_store.dto.admin.color.AdminColorResponse;
import com.example.fashion_store.service.admin.AdminColorService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/colors")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class AdminColorController {

    private final AdminColorService adminColorService;

    public AdminColorController(AdminColorService adminColorService) {
        this.adminColorService = adminColorService;
    }

    @GetMapping
    public List<AdminColorResponse> getAll() {
        return adminColorService.getAll();
    }

    @PostMapping
    public AdminColorResponse create(@RequestBody AdminColorRequest req) {
        return adminColorService.create(req);
    }

    @PutMapping("/{id}")
    public AdminColorResponse update(@PathVariable Integer id, @RequestBody AdminColorRequest req) {
        return adminColorService.update(id, req);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        adminColorService.delete(id);
    }
}
