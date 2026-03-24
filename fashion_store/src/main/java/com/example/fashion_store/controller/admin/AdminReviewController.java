package com.example.fashion_store.controller.admin;

import com.example.fashion_store.dto.review.ReviewResponse;
import com.example.fashion_store.entity.ProductReview;
import com.example.fashion_store.service.admin.AdminProductReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin/reviews")
@RequiredArgsConstructor
public class AdminReviewController {

    private final AdminProductReviewService service;

    // ===== LIST ALL REVIEW =====
    @GetMapping
    public ResponseEntity<List<ReviewResponse>> getAll() {

        List<ProductReview> reviews = service.getAll();

        List<ReviewResponse> result = reviews.stream().map(r -> {
            ReviewResponse dto = new ReviewResponse();
            dto.setId(r.getId());
            dto.setRating(r.getRating());
            dto.setComment(r.getComment());
            dto.setImage(r.getImage());
            dto.setCreatedAt(r.getCreatedAt());

            if (r.getCustomer() != null) {
                dto.setCustomerName(r.getCustomer().getHoTen());
            }

            return dto;
        }).collect(Collectors.toList());

        return ResponseEntity.ok(result);
    }

    // ===== DELETE REVIEW =====
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
