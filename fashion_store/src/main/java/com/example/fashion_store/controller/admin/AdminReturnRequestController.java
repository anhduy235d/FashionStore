package com.example.fashion_store.controller.admin;

import com.example.fashion_store.dto.admin.returns.AdminUpdateReturnStatusRequest;
import com.example.fashion_store.dto.returns.ReturnDetailResponse;
import com.example.fashion_store.dto.returns.ReturnSummaryResponse;
import com.example.fashion_store.service.admin.AdminReturnRequestService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/returns")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class AdminReturnRequestController {

    private final AdminReturnRequestService service;

    public AdminReturnRequestController(AdminReturnRequestService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<ReturnSummaryResponse>> list() {
        return ResponseEntity.ok(service.listAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ReturnDetailResponse> detail(@PathVariable Integer id) {
        return ResponseEntity.ok(service.detail(id));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<String> updateStatus(@PathVariable Integer id,
                                               @RequestBody AdminUpdateReturnStatusRequest req) {
        service.updateStatus(id, req);
        return ResponseEntity.ok("Cập nhật trạng thái phiếu đổi trả thành công");
    }
}
