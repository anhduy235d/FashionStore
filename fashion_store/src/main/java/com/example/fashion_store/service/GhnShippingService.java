package com.example.fashion_store.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class GhnShippingService {

    @Value("${ghn.token}")
    private String token;

    @Value("${ghn.shop-id}")
    private Integer shopId;

    @Value("${ghn.from-district-id}")
    private Integer fromDistrictId;

    @Value("${ghn.from-ward-code}")
    private String fromWardCode;

    private final RestTemplate restTemplate = new RestTemplate();

    public Double calculateShippingFee(
            Integer toDistrictId,
            String toWardCode,
            Integer totalQuantity
    ) {

        String url = "https://online-gateway.ghn.vn/shiip/public-api/v2/shipping-order/fee";

        HttpHeaders headers = new HttpHeaders();
        headers.set("Token", token);
        headers.set("ShopId", shopId.toString());
        headers.setContentType(MediaType.APPLICATION_JSON);

        // Giả định 1 sản phẩm ~ 300g, tối thiểu 500g
        int weight = Math.max(500, totalQuantity * 300);

        Map<String, Object> body = new HashMap<>();
        body.put("service_type_id", 2); // GHN Standard
        body.put("from_district_id", fromDistrictId);
        body.put("from_ward_code", fromWardCode);
        body.put("to_district_id", toDistrictId);
        body.put("to_ward_code", toWardCode);
        body.put("height", 10);
        body.put("length", 20);
        body.put("width", 20);
        body.put("weight", weight);

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

        ResponseEntity<Map> res = restTemplate.postForEntity(url, entity, Map.class);

        Map data = (Map) res.getBody().get("data");
        return Double.valueOf(data.get("total").toString());
    }
    public Object getProvinces() {
        String url = "https://online-gateway.ghn.vn/shiip/public-api/master-data/province";

        HttpHeaders headers = new HttpHeaders();
        headers.set("Token", token);

        HttpEntity<?> entity = new HttpEntity<>(headers);
        ResponseEntity<Map> res = restTemplate.exchange(
                url, HttpMethod.GET, entity, Map.class);

        return res.getBody().get("data");
    }

    public Object getDistricts(Integer provinceId) {
        String url = "https://online-gateway.ghn.vn/shiip/public-api/master-data/district";

        HttpHeaders headers = new HttpHeaders();
        headers.set("Token", token);

        Map<String, Object> body = new HashMap<>();
        body.put("province_id", provinceId);

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

        ResponseEntity<Map> res = restTemplate.postForEntity(url, entity, Map.class);
        return res.getBody().get("data");
    }

    public Object getWards(Integer districtId) {
        String url = "https://online-gateway.ghn.vn/shiip/public-api/master-data/ward";

        HttpHeaders headers = new HttpHeaders();
        headers.set("Token", token);

        Map<String, Object> body = new HashMap<>();
        body.put("district_id", districtId);

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

        ResponseEntity<Map> res = restTemplate.postForEntity(url, entity, Map.class);
        return res.getBody().get("data");
    }
}
