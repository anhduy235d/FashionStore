package com.example.fashion_store.service.payment;

import java.util.Map;

public interface MomoPaymentService {

    String createPayment(Integer orderId);

    void handleIpn(Object payload);

    void confirmReturn(Map<String, String> body);
}
