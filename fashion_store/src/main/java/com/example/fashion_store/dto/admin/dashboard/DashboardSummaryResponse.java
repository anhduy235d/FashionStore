package com.example.fashion_store.dto.admin.dashboard;

public class DashboardSummaryResponse {
    private Double totalRevenue;
    private Long totalOrders;
    private Long totalPaidOrders;
    private Long totalCanceledOrders;

    private Double todayRevenue;
    private Long todayOrders;

    public Double getTotalRevenue() { return totalRevenue; }
    public void setTotalRevenue(Double totalRevenue) { this.totalRevenue = totalRevenue; }

    public Long getTotalOrders() { return totalOrders; }
    public void setTotalOrders(Long totalOrders) { this.totalOrders = totalOrders; }

    public Long getTotalPaidOrders() { return totalPaidOrders; }
    public void setTotalPaidOrders(Long totalPaidOrders) { this.totalPaidOrders = totalPaidOrders; }

    public Long getTotalCanceledOrders() { return totalCanceledOrders; }
    public void setTotalCanceledOrders(Long totalCanceledOrders) { this.totalCanceledOrders = totalCanceledOrders; }

    public Double getTodayRevenue() { return todayRevenue; }
    public void setTodayRevenue(Double todayRevenue) { this.todayRevenue = todayRevenue; }

    public Long getTodayOrders() { return todayOrders; }
    public void setTodayOrders(Long todayOrders) { this.todayOrders = todayOrders; }
}
