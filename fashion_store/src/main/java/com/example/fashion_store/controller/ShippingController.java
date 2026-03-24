package com.example.fashion_store.controller;

import com.example.fashion_store.service.GhnShippingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/shipping")
public class ShippingController {

    private final GhnShippingService ghnShippingService;

    public ShippingController(GhnShippingService ghnShippingService) {
        this.ghnShippingService = ghnShippingService;
    }

    @GetMapping("/fee")
    public ResponseEntity<?> getFee(
            @RequestParam Integer toDistrictId,
            @RequestParam String toWardCode,
            @RequestParam Integer totalQuantity
    ) {
        Double fee = ghnShippingService.calculateShippingFee(
                toDistrictId,
                toWardCode,
                totalQuantity
        );
        return ResponseEntity.ok(Map.of("shippingFee", fee));
    }

    // LẤY TỈNH
    @GetMapping("/provinces")
    public ResponseEntity<?> getProvinces() {
        return ResponseEntity.ok(ghnShippingService.getProvinces());
    }

    // LẤY HUYỆN
    @GetMapping("/districts")
    public ResponseEntity<?> getDistricts(@RequestParam Integer provinceId) {
        return ResponseEntity.ok(ghnShippingService.getDistricts(provinceId));
    }

    // LẤY XÃ
    @GetMapping("/wards")
    public ResponseEntity<?> getWards(@RequestParam Integer districtId) {
        return ResponseEntity.ok(ghnShippingService.getWards(districtId));
    }
}