package com.example.fashion_store.controller.admin;

import com.example.fashion_store.dto.admin.order.AdminOrderResponse;
import com.example.fashion_store.dto.admin.order.AdminOrderStatusRequest;
import com.example.fashion_store.service.admin.AdminOrderService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/orders")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class AdminOrderController {

    private final AdminOrderService adminOrderService;

    public AdminOrderController(AdminOrderService adminOrderService) {
        this.adminOrderService = adminOrderService;
    }

    @GetMapping
    public List<AdminOrderResponse> getAll() {
        return adminOrderService.getAll();
    }

    @GetMapping("/{id}")
    public AdminOrderResponse getDetail(@PathVariable Integer id) {
        return adminOrderService.getDetail(id);
    }

    @PutMapping("/{id}/status")
    public AdminOrderResponse updateStatus(@PathVariable Integer id,
                                           @RequestBody AdminOrderStatusRequest req) {
        return adminOrderService.updateStatus(id, req.getStatus());
    }

    @PutMapping("/{id}/paid")
    public AdminOrderResponse markPaid(@PathVariable Integer id,
                                       @RequestParam boolean paid) {
        return adminOrderService.markPaid(id, paid);
    }

    @PutMapping("/{id}/delivered")
    public AdminOrderResponse markDelivered(@PathVariable Integer id) {
        return adminOrderService.markDelivered(id);
    }

    @PutMapping("/{id}/cancel")
    public AdminOrderResponse cancel(@PathVariable Integer id) {
        return adminOrderService.cancel(id);
    }
}
