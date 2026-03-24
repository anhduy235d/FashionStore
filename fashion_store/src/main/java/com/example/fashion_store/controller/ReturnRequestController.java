package com.example.fashion_store.controller;

import com.example.fashion_store.dto.returns.*;
import com.example.fashion_store.service.ReturnRequestService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/returns")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class ReturnRequestController {

    private final ReturnRequestService service;

    public ReturnRequestController(ReturnRequestService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<ReturnDetailResponse> create(@RequestBody ReturnCreateRequest request) {
        return ResponseEntity.ok(service.create(request));
    }

    @GetMapping("/my")
    public ResponseEntity<List<ReturnSummaryResponse>> myList() {
        return ResponseEntity.ok(service.myReturns());
    }

    @GetMapping("/my/{id}")
    public ResponseEntity<ReturnDetailResponse> myDetail(@PathVariable Integer id) {
        return ResponseEntity.ok(service.myReturnDetail(id));
    }

    @PutMapping("/my/{id}/cancel")
    public ResponseEntity<String> cancel(@PathVariable Integer id) {
        service.cancelMyReturn(id);
        return ResponseEntity.ok("Hủy phiếu đổi trả thành công");
    }

    @PutMapping("/my/{id}")
    public ResponseEntity<ReturnDetailResponse> update(@PathVariable Integer id,
                                                       @RequestBody ReturnUpdateRequest request) {
        return ResponseEntity.ok(service.updateMyReturn(id, request));
    }
}
