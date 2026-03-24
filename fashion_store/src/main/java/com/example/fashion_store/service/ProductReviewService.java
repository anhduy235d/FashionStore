package com.example.fashion_store.service;

import com.example.fashion_store.dto.review.CreateReviewRequest;
import com.example.fashion_store.entity.ProductReview;
import com.example.fashion_store.repository.KhachHangRepository;
import com.example.fashion_store.repository.OrderItemRepository;
import com.example.fashion_store.repository.ProductRepository;
import com.example.fashion_store.repository.ProductReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductReviewService {

    private final ReviewPermissionService permissionService;
    private final ProductReviewRepository reviewRepo;
    private final OrderItemRepository orderItemRepo;
    private final ProductRepository productRepo;
    private final KhachHangRepository customerRepo;

    @Transactional
    public void createReview(CreateReviewRequest req, Integer customerId) {

        permissionService.validateCanReview(
                req.getOrderItemId(),
                customerId
        );

        ProductReview review = new ProductReview();
        review.setRating(req.getRating());
        review.setComment(req.getComment());
        review.setImage(req.getImage());
        review.setCreatedAt(LocalDateTime.now());

        review.setOrderItem(
                orderItemRepo.findById(req.getOrderItemId())
                        .orElseThrow()
        );

        review.setCustomer(
                customerRepo.findById(customerId)
                        .orElseThrow()
        );

        review.setProduct(
                productRepo.findById(req.getProductId())
                        .orElseThrow()
        );

        reviewRepo.save(review);
    }
    @Transactional(readOnly = true)
    public List<ProductReview> getReviewsByProduct(Integer productId) {
        return reviewRepo.findByProduct_IdOrderByCreatedAtDesc(productId);
    }
}
