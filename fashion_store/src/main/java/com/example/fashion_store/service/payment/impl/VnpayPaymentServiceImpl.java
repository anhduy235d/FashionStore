package com.example.fashion_store.service.payment.impl;

import com.example.fashion_store.entity.Order;
import com.example.fashion_store.repository.OrderRepository;
import com.example.fashion_store.service.payment.VnpayPaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.*;

@Service
@RequiredArgsConstructor
public class VnpayPaymentServiceImpl implements VnpayPaymentService {

    @Value("${vnpay.tmn-code}")
    private String vnpTmnCode;

    @Value("${vnpay.hash-secret}")
    private String vnpHashSecret;

    @Value("${vnpay.pay-url}")
    private String vnpPayUrl;

    @Value("${vnpay.return-url}")
    private String vnpReturnUrl;

    private final OrderRepository orderRepository;

    @Override
    public String createPayment(Integer orderId, String ipAddr) throws Exception {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        Map<String, String> vnp_Params = new HashMap<>();

        vnp_Params.put("vnp_Version", "2.1.0");
        vnp_Params.put("vnp_Command", "pay");
        vnp_Params.put("vnp_TmnCode", vnpTmnCode);

        // ⚠️ BẮT BUỘC x100
        long amount = order.getGrandTotal().longValue() * 100;
        vnp_Params.put("vnp_Amount", String.valueOf(amount));

        vnp_Params.put("vnp_CurrCode", "VND");
        vnp_Params.put("vnp_TxnRef", orderId.toString());

        // ⚠️ KHÔNG DÙNG DẤU CÁCH, KHÔNG #
        vnp_Params.put("vnp_OrderInfo", "Thanh_toan_don_hang_" + orderId);

        vnp_Params.put("vnp_OrderType", "other");
        vnp_Params.put("vnp_Locale", "vn");
        vnp_Params.put("vnp_ReturnUrl", vnpReturnUrl);
        vnp_Params.put("vnp_IpAddr", ipAddr);

        // ===== TIMEZONE VNPay =====
        Calendar cld = Calendar.getInstance(TimeZone.getTimeZone("Etc/GMT+7"));
        SimpleDateFormat formatter = new SimpleDateFormat("yyyyMMddHHmmss");

        String vnp_CreateDate = formatter.format(cld.getTime());
        vnp_Params.put("vnp_CreateDate", vnp_CreateDate);

        cld.add(Calendar.MINUTE, 15);
        String vnp_ExpireDate = formatter.format(cld.getTime());
        vnp_Params.put("vnp_ExpireDate", vnp_ExpireDate);

        // ===== SORT FIELD =====
        List<String> fieldNames = new ArrayList<>(vnp_Params.keySet());
        Collections.sort(fieldNames);

        StringBuilder hashData = new StringBuilder();
        StringBuilder query = new StringBuilder();

        Iterator<String> itr = fieldNames.iterator();
        while (itr.hasNext()) {
            String fieldName = itr.next();
            String fieldValue = vnp_Params.get(fieldName);

            if (fieldValue != null && fieldValue.length() > 0) {

                String encodedValue =
                        URLEncoder.encode(fieldValue, StandardCharsets.US_ASCII.toString());

                // ===== HASH DATA (ENCODE VALUE) =====
                hashData.append(fieldName)
                        .append('=')
                        .append(encodedValue);

                // ===== QUERY STRING =====
                query.append(URLEncoder.encode(fieldName, StandardCharsets.US_ASCII.toString()))
                        .append('=')
                        .append(encodedValue);

                if (itr.hasNext()) {
                    hashData.append('&');
                    query.append('&');
                }
            }
        }

        String vnp_SecureHash = hmacSHA512(vnpHashSecret, hashData.toString());

        return vnpPayUrl
                + "?"
                + query
                + "&vnp_SecureHash="
                + vnp_SecureHash;
    }

    @Override
    public void handleIpn(Map<String, String> params) {
        try {
            System.out.println("🔥 VNPAY CALLBACK HIT: " + params);

            String secureHash = params.remove("vnp_SecureHash");
            params.remove("vnp_SecureHashType");

            List<String> keys = new ArrayList<>(params.keySet());
            Collections.sort(keys);

            StringBuilder hashData = new StringBuilder();
            for (String k : keys) {
                String v = params.get(k);
                if (v != null && !v.isEmpty()) {
                    hashData.append(k).append('=')
                            .append(URLEncoder.encode(v, StandardCharsets.US_ASCII))
                            .append('&');
                }
            }
            hashData.setLength(hashData.length() - 1);

            String checkHash = hmacSHA512(vnpHashSecret, hashData.toString());
            if (!checkHash.equalsIgnoreCase(secureHash)) {
                System.out.println("❌ VNPAY INVALID SIGNATURE");
                return;
            }

            if (!"00".equals(params.get("vnp_ResponseCode"))) return;

            Integer orderId = Integer.valueOf(params.get("vnp_TxnRef"));

            Order order = orderRepository.findById(orderId)
                    .orElseThrow(() -> new RuntimeException("Order not found"));

            if (Boolean.TRUE.equals(order.getIsPaid())) return;

            order.setIsPaid(true);
            orderRepository.save(order);

            System.out.println("✅ VNPAY MARK PAID orderId=" + orderId);

        } catch (Exception e) {
            throw new RuntimeException("VNPay callback error", e);
        }
    }


    // ================= SIGN =================
    private String hmacSHA512(String key, String data) throws Exception {
        Mac mac = Mac.getInstance("HmacSHA512");
        SecretKeySpec secretKey =
                new SecretKeySpec(key.getBytes(StandardCharsets.UTF_8), "HmacSHA512");
        mac.init(secretKey);

        byte[] rawHmac = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
        StringBuilder hex = new StringBuilder();
        for (byte b : rawHmac) {
            String s = Integer.toHexString(0xff & b);
            if (s.length() == 1) hex.append('0');
            hex.append(s);
        }
        return hex.toString();
    }

    @Transactional
    public void confirmReturn(Map<String, String> body) {

        if (!"00".equals(body.get("vnp_ResponseCode"))) return;

        String vnpTxnRef = body.get("vnp_TxnRef");

        Integer orderId = Integer.parseInt(vnpTxnRef);

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (Boolean.TRUE.equals(order.getIsPaid())) return;

        order.setIsPaid(true);
        order.setStatus("Chờ xác nhận");
        orderRepository.save(order);
    }

}
