package com.example.fashion_store.service.admin;

import com.example.fashion_store.dto.admin.dashboard.DashboardSummaryResponse;
import com.example.fashion_store.dto.admin.dashboard.OrdersByStatusResponse;
import com.example.fashion_store.dto.admin.dashboard.RevenueByDayResponse;

import java.time.LocalDate;
import java.util.List;

public interface AdminDashboardService {
    DashboardSummaryResponse summary();
    List<RevenueByDayResponse> revenueByDay(LocalDate from, LocalDate to);
    List<OrdersByStatusResponse> ordersByStatus(LocalDate from, LocalDate to);
}
