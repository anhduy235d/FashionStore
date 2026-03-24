package com.example.fashion_store.service.admin;

import com.example.fashion_store.dto.admin.promotions.AssignPromotionRequest;
import com.example.fashion_store.dto.admin.promotions.PromotionResponse;
import com.example.fashion_store.dto.admin.promotions.PromotionUpsertRequest;
import com.example.fashion_store.dto.promotion.PromotionValidateResponse;

import java.util.List;

public interface AdminPromotionService {
    List<PromotionResponse> list();
    PromotionResponse detail(Integer id);
    PromotionResponse create(PromotionUpsertRequest req);
    PromotionResponse update(Integer id, PromotionUpsertRequest req);
    void softDelete(Integer id);

    void assignToProduct(Integer productId, AssignPromotionRequest req);


    PromotionValidateResponse validatePromotionCode(String code);
}
