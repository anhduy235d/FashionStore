package com.example.fashion_store.service.admin;

import com.example.fashion_store.entity.ProductReview;
import com.example.fashion_store.repository.ProductReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminProductReviewService {

    private final ProductReviewRepository reviewRepo;

    public List<ProductReview> getAll() {
        return reviewRepo.findAll();
    }

    public void delete(Integer reviewId) {
        reviewRepo.deleteById(reviewId);
    }
}
