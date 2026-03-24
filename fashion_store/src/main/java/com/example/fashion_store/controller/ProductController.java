package com.example.fashion_store.controller;

import com.example.fashion_store.dto.product.ProductDetailResponse;
import com.example.fashion_store.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public ResponseEntity<List<ProductDetailResponse>> searchProducts(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Integer categoryId,
            @RequestParam(required = false) String gender
    ) {
        List<ProductDetailResponse> result =
                productService.searchProducts(keyword, categoryId, gender);
        return ResponseEntity.ok(result);
    }

    /*
     * Lấy chi tiết 1 sản phẩm
     */
    @GetMapping("/{id}")
    public ResponseEntity<ProductDetailResponse> getDetail(@PathVariable Integer id) {
        return ResponseEntity.ok(productService.getProductById(id));
    }
}
