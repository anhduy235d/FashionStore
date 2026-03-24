package com.example.fashion_store.repository;

import com.example.fashion_store.entity.ReturnRequest;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ReturnRequestRepository extends JpaRepository<ReturnRequest, Integer> {

    List<ReturnRequest> findByOrder_Customer_IdOrderByCreatedAtDesc(Integer customerId);
    Optional<ReturnRequest> findByIdAndOrder_Customer_Id(Integer id, Integer customerId);
    boolean existsByOrder_IdAndStatusIn(Integer orderId, List<String> statuses);

    @EntityGraph(attributePaths = {
            "order",
            "items",
            "items.orderItem",
            "items.orderItem.variant",
            "items.orderItem.variant.product",
            "items.orderItem.variant.color",
            "items.orderItem.variant.size"
    })
    Optional<ReturnRequest> findWithDetailById(Integer id);
}
