package com.example.fashion_store.controller.admin;

import com.example.fashion_store.dto.admin.product.AdminVariantResponse;
import com.example.fashion_store.dto.admin.product.AdminVariantUpdateRequest;
import com.example.fashion_store.service.admin.AdminVariantService;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class AdminVariantController {

    private final AdminVariantService adminVariantService;

    public AdminVariantController(AdminVariantService adminVariantService) {
        this.adminVariantService = adminVariantService;
    }

    // GET /api/admin/products/{productId}/variants
    @GetMapping("/products/{productId}/variants")
    public List<AdminVariantResponse> listByProduct(@PathVariable Integer productId) {
        return adminVariantService.listByProduct(productId);
    }

    // PUT /api/admin/variants/{id}
    @PutMapping("/variants/{variantId}")
    public AdminVariantResponse update(@PathVariable Integer variantId,
                                       @RequestBody AdminVariantUpdateRequest request) {
        return adminVariantService.update(variantId, request);
    }
}
