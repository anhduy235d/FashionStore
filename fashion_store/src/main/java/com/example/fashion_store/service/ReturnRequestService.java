package com.example.fashion_store.service;

import com.example.fashion_store.dto.returns.*;

import java.util.List;

public interface ReturnRequestService {
    ReturnDetailResponse create(ReturnCreateRequest request);
    List<ReturnSummaryResponse> myReturns();
    ReturnDetailResponse myReturnDetail(Integer id);
    void cancelMyReturn(Integer id);
    ReturnDetailResponse updateMyReturn(Integer id, ReturnUpdateRequest request);
}
