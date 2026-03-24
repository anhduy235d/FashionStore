package com.example.fashion_store.service.admin.impl;

import com.example.fashion_store.dto.admin.dashboard.DashboardSummaryResponse;
import com.example.fashion_store.dto.admin.dashboard.OrdersByStatusResponse;
import com.example.fashion_store.dto.admin.dashboard.RevenueByDayResponse;
import com.example.fashion_store.repository.OrderRepository;
import com.example.fashion_store.service.admin.AdminDashboardService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.sql.Date;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class AdminDashboardServiceImpl implements AdminDashboardService {

    private final OrderRepository orderRepository;

    public AdminDashboardServiceImpl(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    @Override
    public DashboardSummaryResponse summary() {
        DashboardSummaryResponse res = new DashboardSummaryResponse();

        res.setTotalRevenue(safeDouble(orderRepository.totalRevenueCompleted()));
        res.setTotalOrders(safeLong(orderRepository.totalOrders()));
        res.setTotalPaidOrders(safeLong(orderRepository.totalPaidOrders()));
        res.setTotalCanceledOrders(safeLong(orderRepository.totalCanceledOrders()));

        LocalDate today = LocalDate.now();
        LocalDateTime from = today.atStartOfDay();
        LocalDateTime to = today.plusDays(1).atStartOfDay();

        res.setTodayRevenue(safeDouble(orderRepository.revenueCompletedInRange(from, to)));
        res.setTodayOrders(safeLong(orderRepository.ordersInRange(from, to)));

        return res;
    }

    @Override
    public List<RevenueByDayResponse> revenueByDay(LocalDate from, LocalDate to) {
        LocalDateTime fromDt = from.atStartOfDay();
        LocalDateTime toDt = to.plusDays(1).atStartOfDay();

        List<Object[]> rows = orderRepository.revenueByDay(fromDt, toDt);

        return rows.stream().map(r -> {
            // r[0] = java.sql.Date do DATE(ngay_tao)
            LocalDate date = ((Date) r[0]).toLocalDate(); // ✅ FIX LỖI CAST
            Double revenue = r[1] == null ? 0.0 : ((Number) r[1]).doubleValue();
            Long orders = r[2] == null ? 0L : ((Number) r[2]).longValue();
            return new RevenueByDayResponse(date, revenue, orders);
        }).toList();
    }

    @Override
    public List<OrdersByStatusResponse> ordersByStatus(LocalDate from, LocalDate to) {
        LocalDateTime fromDt = from.atStartOfDay();
        LocalDateTime toDt = to.plusDays(1).atStartOfDay();

        List<Object[]> rows = orderRepository.ordersByStatus(fromDt, toDt);

        return rows.stream().map(r -> {
            String status = r[0] == null ? "UNKNOWN" : String.valueOf(r[0]);
            Long count = r[1] == null ? 0L : ((Number) r[1]).longValue();
            return new OrdersByStatusResponse(status, count);
        }).toList();
    }

    private Double safeDouble(Double v) { return v == null ? 0.0 : v; }
    private Long safeLong(Long v) { return v == null ? 0L : v; }
}
