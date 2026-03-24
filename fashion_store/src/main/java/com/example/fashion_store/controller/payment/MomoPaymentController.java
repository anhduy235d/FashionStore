package com.example.fashion_store.controller.payment;

import com.example.fashion_store.service.payment.MomoPaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/payments/momo")
@RequiredArgsConstructor
@CrossOrigin
public class MomoPaymentController {

    private final MomoPaymentService momoPaymentService;

    @PostMapping("/create/{orderId}")
    public ResponseEntity<?> createPayment(@PathVariable Integer orderId) {

        String payUrl = momoPaymentService.createPayment(orderId);

        return ResponseEntity.ok(
                Map.of(
                        "orderId", orderId,
                        "payUrl", payUrl
                )
        );
    }


    @PostMapping("/ipn")
    public ResponseEntity<?> handleIpn(@RequestBody Map<String, Object> payload) {

        momoPaymentService.handleIpn(payload);

        return ResponseEntity.ok(Map.of("message", "IPN received"));
    }

    @GetMapping("/return")
    public ResponseEntity<?> returnFromMomo(@RequestParam Map<String, String> params) {


        return ResponseEntity.ok(
                Map.of(
                        "message", "Thanh toán MoMo hoàn tất",
                        "data", params
                )
        );
    }
    @PostMapping("/confirm")
    public ResponseEntity<?> confirm(@RequestBody Map<String, String> body) {
        momoPaymentService.confirmReturn(body);
        return ResponseEntity.ok().build();
    }

}
