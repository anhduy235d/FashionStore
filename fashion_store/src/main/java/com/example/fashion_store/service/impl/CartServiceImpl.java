package com.example.fashion_store.service.impl;

import com.example.fashion_store.dto.cart.AddToCartRequest;
import com.example.fashion_store.dto.cart.CartResponse;
import com.example.fashion_store.dto.cart.UpdateCartQuantityRequest;
import com.example.fashion_store.entity.Cart;
import com.example.fashion_store.entity.CartItem;
import com.example.fashion_store.entity.KhachHang;
import com.example.fashion_store.entity.Product;
import com.example.fashion_store.entity.ProductVariant;
import com.example.fashion_store.mapper.CartMapper;
import com.example.fashion_store.repository.CartItemRepository;
import com.example.fashion_store.repository.CartRepository;
import com.example.fashion_store.repository.KhachHangRepository;
import com.example.fashion_store.repository.ProductVariantRepository;
import com.example.fashion_store.service.CartService;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@Transactional
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final KhachHangRepository khachHangRepository;
    private final ProductVariantRepository productVariantRepository;

    @PersistenceContext
    private EntityManager entityManager;

    public CartServiceImpl(
            CartRepository cartRepository,
            CartItemRepository cartItemRepository,
            KhachHangRepository khachHangRepository,
            ProductVariantRepository productVariantRepository
    ) {
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.khachHangRepository = khachHangRepository;
        this.productVariantRepository = productVariantRepository;
    }

    private KhachHang getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || auth instanceof AnonymousAuthenticationToken) {
            throw new RuntimeException("Bạn chưa đăng nhập");
        }
        String email = auth.getName(); // subject = email
        return khachHangRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    private Cart getOrCreateCart(KhachHang user) {
        return cartRepository.findByCustomer(user)
                .orElseGet(() -> {
                    Cart c = new Cart();
                    c.setCustomer(user);
                    c.setCreatedAt(LocalDateTime.now());
                    c.setUpdatedAt(LocalDateTime.now());
                    return cartRepository.save(c);
                });
    }

    private Cart loadFullCart(KhachHang user) {
        return cartRepository.findByCustomer(user)
                .orElseThrow(() -> new RuntimeException("Cart not found"));
    }

    @Override
    public CartResponse getMyCart() {
        KhachHang user = getCurrentUser();
        getOrCreateCart(user);
        Cart cart = loadFullCart(user);
        return CartMapper.toResponse(cart);
    }

    @Override
    public CartResponse addItem(AddToCartRequest request) {
        if (request.getVariantId() == null || request.getQuantity() == null || request.getQuantity() <= 0) {
            throw new RuntimeException("Variant hoặc số lượng không hợp lệ");
        }

        KhachHang user = getCurrentUser();
        Cart cart = getOrCreateCart(user);

        ProductVariant variant = productVariantRepository.findById(request.getVariantId())
                .orElseThrow(() -> new RuntimeException("Variant not found"));

        Product product = variant.getProduct();
        if (product == null) throw new RuntimeException("Variant không có product");

        double base = product.getBasePrice() == null ? 0.0 : product.getBasePrice();
        double extra = variant.getExtraPrice() == null ? 0.0 : variant.getExtraPrice();
        double unitPrice = base + extra;

        CartItem item = cartItemRepository
                .findByCartIdAndProductVariantId(cart.getId(), variant.getId())
                .orElse(null);

        if (item == null) {
            item = new CartItem();
            item.setCart(cart);
            item.setProductVariant(variant);
            item.setQuantity(request.getQuantity());
            item.setUnitPrice(unitPrice);

            // ✅ add vào list để cart quản lý relationship
            cart.getItems().add(item);
        } else {
            item.setQuantity(item.getQuantity() + request.getQuantity());
            item.setUnitPrice(unitPrice);
        }

        cart.setUpdatedAt(LocalDateTime.now());
        cartRepository.save(cart);

        // ✅ reload full
        Cart full = loadFullCart(user);
        return CartMapper.toResponse(full);
    }

    @Override
    public CartResponse updateQuantity(UpdateCartQuantityRequest request) {
        if (request.getVariantId() == null || request.getQuantity() <= 0) {
            throw new RuntimeException("Variant hoặc số lượng không hợp lệ");
        }

        KhachHang user = getCurrentUser();
        Cart cart = getOrCreateCart(user);

        CartItem item = cartItemRepository
                .findByCartIdAndProductVariantId(cart.getId(), request.getVariantId())
                .orElseThrow(() -> new RuntimeException("Item not found"));

        item.setQuantity(request.getQuantity());
        cart.setUpdatedAt(LocalDateTime.now());
        cartItemRepository.save(item);

        Cart full = loadFullCart(user);
        return CartMapper.toResponse(full);
    }

    // ✅✅✅ FIX CLEAR CART: clear collection + flush + clear cache + reload
    @Override
    @Transactional
    public CartResponse clearCart() {
        KhachHang user = getCurrentUser();
        Cart cart = getOrCreateCart(user);

        // ✅ orphanRemoval=true => clear list sẽ delete DB
        cart.getItems().clear();
        cart.setUpdatedAt(LocalDateTime.now());
        cartRepository.save(cart);

        entityManager.flush();
        entityManager.clear();

        Cart full = loadFullCart(user);
        return CartMapper.toResponse(full);
    }

    // ✅✅✅ FIX REMOVE ITEM: remove khỏi collection + flush + clear cache + reload
    @Override
    @Transactional
    public CartResponse removeItem(Integer itemId) {
        KhachHang current = getCurrentUser();
        Cart cart = loadFullCart(current);

        CartItem target = null;
        for (CartItem ci : cart.getItems()) {
            if (ci.getId() != null && ci.getId().equals(itemId)) {
                target = ci;
                break;
            }
        }

        if (target == null) {
            throw new RuntimeException("Không tìm thấy item trong giỏ hàng");
        }


        cart.getItems().remove(target);

        cart.setUpdatedAt(LocalDateTime.now());
        cartRepository.save(cart);

        entityManager.flush();
        entityManager.clear();

        Cart full = loadFullCart(current);
        return CartMapper.toResponse(full);
    }
}
