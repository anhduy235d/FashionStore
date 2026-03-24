package com.example.fashion_store.service.payment.impl;

import com.example.fashion_store.entity.Order;
import com.example.fashion_store.entity.OrderStatus;
import com.example.fashion_store.repository.OrderRepository;
import com.example.fashion_store.service.payment.MomoPaymentService;
import lombok.RequiredArgsConstructor;
import org.apache.commons.codec.binary.Hex;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.util.*;

@Service
@RequiredArgsConstructor
public class MomoPaymentServiceImpl implements MomoPaymentService {

    @Value("${momo.partner-code}")
    private String partnerCode;

    @Value("${momo.access-key}")
    private String accessKey;

    @Value("${momo.secret-key}")
    private String secretKey;

    @Value("${momo.endpoint}")
    private String endpoint;

    @Value("${momo.return-url}")
    private String returnUrl;

    @Value("${momo.notify-url}")
    private String notifyUrl;

    private final OrderRepository orderRepository;
    private final RestTemplate restTemplate = new RestTemplate();

    @Override
    public String createPayment(Integer orderId) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy đơn hàng"));

        int amount = order.getGrandTotal().intValue();

        String requestId = UUID.randomUUID().toString();
        String orderInfo = "Thanh toán đơn hàng #" + orderId;
        String extraData = "";
        String momoOrderId = "FS_" + orderId + "_" + System.currentTimeMillis();

        String rawSignature =
                "accessKey=" + accessKey +
                        "&amount=" + amount +
                        "&extraData=" + extraData +
                        "&ipnUrl=" + notifyUrl +
                        "&orderId=" + momoOrderId +
                        "&orderInfo=" + orderInfo +
                        "&partnerCode=" + partnerCode +
                        "&redirectUrl=" + returnUrl +
                        "&requestId=" + requestId +
                        "&requestType=captureWallet";


        String signature = hmacSHA256(rawSignature, secretKey);

        Map<String, Object> body = new HashMap<>();
        body.put("partnerCode", partnerCode);
        body.put("accessKey", accessKey);
        body.put("requestId", requestId);
        body.put("amount", amount);
        body.put("orderId", momoOrderId);
        body.put("orderInfo", orderInfo);
        body.put("redirectUrl", returnUrl);
        body.put("ipnUrl", notifyUrl);
        body.put("requestType", "captureWallet");
        body.put("extraData", extraData);
        body.put("signature", signature);
        body.put("lang", "vi");

        Map<?, ?> response = restTemplate.postForObject(endpoint, body, Map.class);

        if (response == null) {
            throw new RuntimeException("MoMo không phản hồi");
        }

        Object resultCode = response.get("resultCode");
        Object message = response.get("message");

        if (!"0".equals(String.valueOf(resultCode))) {
            throw new RuntimeException("MoMo lỗi: " + message);
        }

        Object payUrl = response.get("payUrl");
        if (payUrl == null) {
            throw new RuntimeException("MoMo không trả payUrl");
        }

        return payUrl.toString();
    }

    @Override
    @SuppressWarnings("unchecked")
    public void handleIpn(Object payload) {
        Map<String, Object> data = (Map<String, Object>) payload;

        System.out.println("🔥 MOMO IPN HIT: " + data);

        if (!"0".equals(String.valueOf(data.get("resultCode")))) return;

        String momoOrderId = String.valueOf(data.get("orderId"));
        // FS_12_1700000000000
        Integer orderId = Integer.parseInt(momoOrderId.split("_")[1]);

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (Boolean.TRUE.equals(order.getIsPaid())) return;

        order.setIsPaid(true);
        order.setStatus(OrderStatus.PENDING.name());
        orderRepository.save(order);

        System.out.println("✅ MOMO MARK PAID orderId=" + orderId);
    }

    private String hmacSHA256(String data, String key) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(key.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
            return Hex.encodeHexString(mac.doFinal(data.getBytes(StandardCharsets.UTF_8)));
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }
    @Transactional
    public void confirmReturn(Map<String, String> body) {

        if (!"0".equals(body.get("resultCode"))) return;

        String momoOrderId = body.get("orderId");
        Integer orderId = Integer.parseInt(momoOrderId.split("_")[1]);

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (Boolean.TRUE.equals(order.getIsPaid())) return;

        order.setIsPaid(true);
        order.setStatus("Chờ xác nhận");
        orderRepository.save(order);
    }

}
