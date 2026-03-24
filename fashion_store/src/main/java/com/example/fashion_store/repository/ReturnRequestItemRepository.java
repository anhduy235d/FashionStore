package com.example.fashion_store.repository;

import com.example.fashion_store.entity.ReturnRequestItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReturnRequestItemRepository extends JpaRepository<ReturnRequestItem, Integer> {
    List<ReturnRequestItem> findByReturnRequest_Id(Integer returnRequestId);

    // chặn tạo trùng sản phẩm khi còn "đang chờ/đang xử lý"
    boolean existsByOrderItem_IdAndReturnRequest_StatusIn(Integer orderItemId, List<String> statuses);
}
