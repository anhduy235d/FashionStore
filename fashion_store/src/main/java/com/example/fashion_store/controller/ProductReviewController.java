package com.example.fashion_store.controller;

import com.example.fashion_store.dto.review.CreateReviewRequest;
import com.example.fashion_store.dto.review.ReviewResponse;
import com.example.fashion_store.entity.CustomUserDetails;
import com.example.fashion_store.entity.ProductReview;
import com.example.fashion_store.service.ProductReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ProductReviewController {

    private final ProductReviewService reviewService;

    // ====== CREATE REVIEW ======
    @PostMapping
    public ResponseEntity<?> createReview(
            @RequestBody CreateReviewRequest req,
            @AuthenticationPrincipal CustomUserDetails user
    ) {
        Integer customerId = user.getKhachHang().getId();

        reviewService.createReview(req, customerId);

        return ResponseEntity.ok().build();
    }

    // ====== GET REVIEW BY PRODUCT ======
    @GetMapping("/product/{productId}")
    public ResponseEntity<List<ReviewResponse>> getByProduct(
            @PathVariable Integer productId
    ) {

        List<ProductReview> reviews =
                reviewService.getReviewsByProduct(productId);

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
}
