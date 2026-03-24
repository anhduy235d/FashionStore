package com.example.fashion_store.controller.admin;

import com.example.fashion_store.dto.admin.dashboard.DashboardSummaryResponse;
import com.example.fashion_store.dto.admin.dashboard.OrdersByStatusResponse;
import com.example.fashion_store.dto.admin.dashboard.RevenueByDayResponse;
import com.example.fashion_store.service.admin.AdminDashboardService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/admin/dashboard")
public class AdminDashboardController {

    private final AdminDashboardService service;

    public AdminDashboardController(AdminDashboardService service) {
        this.service = service;
    }

    @GetMapping("/summary")
    public ResponseEntity<DashboardSummaryResponse> summary() {
        return ResponseEntity.ok(service.summary());
    }

    @GetMapping("/revenue-by-day")
    public ResponseEntity<List<RevenueByDayResponse>> revenueByDay(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to
    ) {
        return ResponseEntity.ok(service.revenueByDay(from, to));
    }

    @GetMapping("/orders-by-status")
    public ResponseEntity<List<OrdersByStatusResponse>> ordersByStatus(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to
    ) {
        return ResponseEntity.ok(service.ordersByStatus(from, to));
    }
}
