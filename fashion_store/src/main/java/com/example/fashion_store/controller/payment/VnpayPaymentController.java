package com.example.fashion_store.controller.payment;

import com.example.fashion_store.service.payment.VnpayPaymentService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/payments/vnpay")
@RequiredArgsConstructor
public class VnpayPaymentController {

    private final VnpayPaymentService vnpayPaymentService;

    @PostMapping("/create/{orderId}")
    public Map<String, Object> createPayment(
            @PathVariable Integer orderId,
            HttpServletRequest request) throws Exception {

        String ipAddr = request.getRemoteAddr();
        String payUrl = vnpayPaymentService.createPayment(orderId, ipAddr);

        return Map.of(
                "orderId", orderId,
                "payUrl", payUrl
        );
    }
    @GetMapping("/return")
    public ResponseEntity<?> returnFromVnpay(@RequestParam Map<String, String> params) {
        vnpayPaymentService.handleIpn(params);
        return ResponseEntity.ok("VNPAY RETURN OK");
    }

    @PostMapping("/ipn")
    public ResponseEntity<?> ipn(@RequestParam Map<String, String> params) {
        vnpayPaymentService.handleIpn(params);
        return ResponseEntity.ok(Map.of("RspCode", "00", "Message", "Confirm Success"));
    }
    @PostMapping("/confirm")
    public ResponseEntity<?> confirm(@RequestBody Map<String, String> body) {
        vnpayPaymentService.confirmReturn(body);
        return ResponseEntity.ok().build();
    }

}
