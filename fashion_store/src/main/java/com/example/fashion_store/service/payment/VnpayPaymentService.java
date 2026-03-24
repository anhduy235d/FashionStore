package com.example.fashion_store.service.payment;

import java.util.Map;

public interface VnpayPaymentService {

    String createPayment(Integer orderId, String ipAddr) throws Exception;

    void handleIpn(Map<String, String> params);
    void confirmReturn(Map<String, String> body);

}
