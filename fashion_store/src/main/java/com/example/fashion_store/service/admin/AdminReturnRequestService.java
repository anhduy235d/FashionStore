package com.example.fashion_store.service.admin;

import com.example.fashion_store.dto.admin.returns.AdminUpdateReturnStatusRequest;
import com.example.fashion_store.dto.returns.ReturnDetailResponse;
import com.example.fashion_store.dto.returns.ReturnSummaryResponse;

import java.util.List;

public interface AdminReturnRequestService {
    List<ReturnSummaryResponse> listAll();
    ReturnDetailResponse detail(Integer id);
    void updateStatus(Integer id, AdminUpdateReturnStatusRequest req);
}
