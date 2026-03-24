package com.example.fashion_store.controller;

import com.example.fashion_store.dto.promotion.PromotionValidateResponse;
import com.example.fashion_store.service.admin.AdminPromotionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/promotions")
@CrossOrigin
public class PromotionController {

    private final AdminPromotionService adminPromotionService;

    public PromotionController(AdminPromotionService adminPromotionService) {
        this.adminPromotionService = adminPromotionService;
    }

    // GET /api/promotions/validate?code=

    @GetMapping("/validate")
    public ResponseEntity<PromotionValidateResponse> validate(@RequestParam("code") String code) {
        return ResponseEntity.ok(adminPromotionService.validatePromotionCode(code));
    }
}
