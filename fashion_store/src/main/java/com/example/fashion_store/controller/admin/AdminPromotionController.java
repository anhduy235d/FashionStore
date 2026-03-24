package com.example.fashion_store.controller.admin;

import com.example.fashion_store.dto.admin.promotions.AssignPromotionRequest;
import com.example.fashion_store.dto.admin.promotions.PromotionResponse;
import com.example.fashion_store.dto.admin.promotions.PromotionUpsertRequest;
import com.example.fashion_store.service.admin.AdminPromotionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/promotions")
@CrossOrigin
public class AdminPromotionController {

    private final AdminPromotionService adminPromotionService;

    public AdminPromotionController(AdminPromotionService adminPromotionService) {
        this.adminPromotionService = adminPromotionService;
    }

    @GetMapping
    public ResponseEntity<List<PromotionResponse>> list() {
        return ResponseEntity.ok(adminPromotionService.list());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PromotionResponse> detail(@PathVariable Integer id) {
        return ResponseEntity.ok(adminPromotionService.detail(id));
    }

    @PostMapping
    public ResponseEntity<PromotionResponse> create(@RequestBody PromotionUpsertRequest req) {
        return ResponseEntity.ok(adminPromotionService.create(req));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PromotionResponse> update(@PathVariable Integer id,
                                                    @RequestBody PromotionUpsertRequest req) {
        return ResponseEntity.ok(adminPromotionService.update(id, req));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        adminPromotionService.softDelete(id);
        return ResponseEntity.noContent().build();
    }

    // PUT /api/admin/promotions/products/{productId}/assign
    @PutMapping("/products/{productId}/assign")
    public ResponseEntity<Void> assignToProduct(@PathVariable Integer productId,
                                                @RequestBody(required = false) AssignPromotionRequest req) {
        adminPromotionService.assignToProduct(productId, req);
        return ResponseEntity.noContent().build();
    }
}
