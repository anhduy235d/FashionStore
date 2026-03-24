# FashionStore Documentation

## Tổng quan dự án

FashionStore là một ứng dụng thương mại điện tử bán quần áo thời trang, bao gồm backend (Spring Boot - Java) và frontend (React - JavaScript). Dự án hỗ trợ quản lý sản phẩm, giỏ hàng, đơn hàng, kho hàng, khuyến mãi, và trả hàng.

- **Backend**: Xử lý logic kinh doanh, API REST, cơ sở dữ liệu (MySQL/PostgreSQL).
- **Frontend**: Giao diện người dùng, gọi API từ backend.
- **Công nghệ**: Spring Boot, JPA/Hibernate, React, Axios, CSS.

## Cấu trúc thư mục

```
fashion_store/          # Backend (Spring Boot)
├── src/main/java/com/example/fashion_store/
│   ├── config/         # Cấu hình (JWT, Security, Static Resources)
│   ├── controller/     # API Controllers (Cart, Order, Product, etc.)
│   │   ├── admin/      # Admin APIs (quản lý sản phẩm, đơn hàng)
│   │   └── payment/    # Thanh toán (VNPay, etc.)
│   ├── dto/            # Data Transfer Objects (request/response)
│   ├── entity/         # JPA Entities (Cart, Order, Product, etc.)
│   ├── exception/      # Custom Exceptions
│   ├── mapper/         # Object Mappers (CartMapper, etc.)
│   ├── repository/     # JPA Repositories
│   ├── service/        # Business Logic Services
│   │   ├── impl/       # Implementations
│   │   └── admin/      # Admin Services
│   └── util/           # Utilities
├── src/main/resources/ # application.properties, static files
├── target/             # Build output
└── pom.xml             # Maven config

fashion-store-fe/       # Frontend (React)
├── src/
│   ├── api/            # API calls (axiosClient, cartApi, etc.)
│   ├── app/            # App.jsx
│   ├── components/     # Reusable components (ProductCard, etc.)
│   ├── context/        # React Context (AuthContext)
│   ├── layouts/        # Layouts (Header, Footer)
│   ├── modules/        # Modules (admin, user pages)
│   ├── routes/         # Routing (AppRoutes, ProtectedRoute)
│   ├── styles/         # CSS files
│   └── index.js        # Entry point
├── public/             # Static assets
├── build/              # Build output
└── package.json        # NPM config
```

## Backend - Chi tiết các module

### 1. Authentication & Security

- **Config**: `SecurityConfig.java` - Cấu hình Spring Security, JWT filter.
- **Controller**: `AuthController.java` - Đăng nhập, đăng ký.
- **Service**: `AuthServiceImpl.java` - Xử lý user authentication.
- **Entity**: `KhachHang.java` (Customer), `CustomUserDetails.java`.

### 2. Giỏ hàng (Cart)

- **Controller**: `CartController.java` - APIs: Lấy giỏ, thêm/xóa item, cập nhật số lượng.
- **Service**: `CartServiceImpl.java` - Logic: Tạo giỏ cho user, tính unitPrice (basePrice + extraPrice), quản lý CartItem.
- **Entity**: `Cart.java` (liên kết Customer), `CartItem.java` (liên kết ProductVariant).
- **Logic quan trọng**: Sử dụng EntityManager để flush changes, tránh cache issues.

### 3. Đơn hàng (Orders)

- **Controller**: `OrderController.java` - Checkout, lấy đơn, hủy đơn. Admin: Cập nhật status.
- **Service**: `OrderServiceImpl.java` - Checkout: Validate stock, tính totalAmount (bao gồm discount), trừ stock, tạo Order/OrderItem, xóa giỏ.
- **Entity**: `Order.java` (status: CHO_XAC_NHAN, etc.), `OrderItem.java` (unitPrice, discountAmount).
- **Logic tính tiền**: Áp dụng Promotion (PRODUCT/ORDER), discount PERCENT hoặc AMOUNT.

### 4. Kho hàng (Inventory)

- **Entity**: `ProductVariant.java` - Field `stock` (int) cho từng variant (size, color).
- **Controller (Admin)**: `AdminVariantController.java` - Cập nhật stock.
- **Logic**: Trong checkout (`OrderServiceImpl`), kiểm tra và trừ stock. Nếu không đủ, throw exception.

### 5. Tính tiền & Khuyến mãi (Billing & Promotions)

- **Service**: `PromotionCalculator.java` - Tính discount cho line item hoặc order.
- **Entity**: `Promotion.java` - discountType (PERCENT/AMOUNT), promotionType (PRODUCT/ORDER).
- **Controller**: `PromotionController.java` - Lấy danh sách promotion.
- **Logic**: Validate promotion ACTIVE và thời gian, áp dụng trong checkout.

### 6. Sản phẩm (Products)

- **Controller**: `ProductController.java` - Tìm kiếm, lấy chi tiết.
- **Service**: `ProductServiceImpl.java` - Query products với filters.
- **Entity**: `Product.java` (basePrice, promotion), `ProductVariant.java`, `Category.java`, `Color.java`, `Size.java`.

### 7. Trả hàng (Returns)

- **Controller**: `ReturnRequestController.java` - Tạo yêu cầu trả hàng.
- **Service**: `ReturnRequestServiceImpl.java` - Xử lý approve/reject, hoàn stock nếu cần.
- **Entity**: `ReturnRequest.java`, `ReturnRequestItem.java`.

### 8. Admin Management

- Controllers: `AdminProductController.java`, `AdminOrderController.java`, etc.
- Services: Quản lý CRUD cho products, orders, promotions.

## Frontend - Chi tiết các module

### 1. API Calls

- `axiosClient.js`: Base Axios instance với interceptors (JWT auth).
- `cartApi.js`, `orderApi.js`, `productApi.js`: Gọi backend APIs.

### 2. Components

- `ProductCard.jsx`: Hiển thị sản phẩm.
- `ReviewForm.jsx`, `StarRating.jsx`: Đánh giá.
- `AdminModal.jsx`, `AdminToolbar.jsx`: Admin UI.

### 3. Pages/Modules

- `user/pages/`: HomePage, ShopPage, CartPage, CheckoutPage, etc.
- `admin/pages/`: Dashboard, ProductManagement, OrderManagement, etc.

### 4. Context & Routing

- `AuthContext.jsx`: Quản lý authentication state.
- `AppRoutes.jsx`: Routing với ProtectedRoute, RequireAdmin.

## API Endpoints quan trọng

- **Cart**: `GET /api/cart`, `POST /api/cart/add`, `PUT /api/cart/update-qty`, `DELETE /api/cart/items/{id}`
- **Order**: `POST /api/orders/checkout`, `GET /api/orders/my`, `PUT /api/orders/my/{id}/cancel`
- **Product**: `GET /api/products`, `GET /api/products/{id}`
- **Admin**: `GET /api/admin/orders`, `PUT /api/admin/variants/{id}` (update stock)

## Giải thích các dòng code quan trọng

Dưới đây là giải thích tập trung vào các đoạn code quan trọng trong backend, đặc biệt là logic xử lý giỏ hàng, đơn hàng, kho, và tính tiền. Tôi sẽ trích dẫn code và giải thích từng phần.

### 1. Giỏ hàng (Cart) - CartServiceImpl.java

- **Tính unitPrice khi thêm item**:

  ```java
  double base = product.getBasePrice() == null ? 0.0 : product.getBasePrice();
  double extra = variant.getExtraPrice() == null ? 0.0 : variant.getExtraPrice();
  double unitPrice = base + extra;
  ```

  - Giải thích: Lấy giá cơ bản từ Product và giá thêm từ ProductVariant (e.g., size/color), cộng lại để có unitPrice cho CartItem.

- **Quản lý CartItem và flush DB**:

  ```java
  cart.getItems().add(item);
  cart.setUpdatedAt(LocalDateTime.now());
  cartRepository.save(cart);
  entityManager.flush();
  entityManager.clear();
  ```

  - Giải thích: Thêm item vào collection của Cart (orphanRemoval=true sẽ xóa khỏi DB khi remove), save, flush để commit ngay, clear cache để reload data chính xác.

### 2. Đơn hàng (Order) - OrderServiceImpl.java

- **Kiểm tra và trừ stock trong checkout**:

  ```java
  if (managedVariant.getStock() < buyQty) {
      throw new RuntimeException("Không đủ tồn kho...");
  }
  managedVariant.setStock(managedVariant.getStock() - buyQty);
  ```

  - Giải thích: Validate stock trước khi trừ. Nếu đủ, giảm stock ngay lập tức để tránh race condition (nhưng cần @Transactional để đảm bảo atomic).

- **Tính discount cho từng item**:

  ```java
  if ("PERCENT".equalsIgnoreCase(appliedPromotion.getDiscountType())) {
      discountAmount = (unitPrice * buyQty * appliedPromotion.getDiscountValue()) / 100.0;
  } else {
      discountAmount = appliedPromotion.getDiscountValue() * buyQty;
  }
  ```

  - Giải thích: Nếu PERCENT, tính % trên tổng line (unitPrice \* qty). Nếu AMOUNT, giảm cố định per unit. Áp dụng cho PRODUCT promotion.

- **Tính totalAmount sau discount**:

  ```java
  totalAmount += item.getLineTotal(); // LineTotal đã trừ discount
  ```

  - Giải thích: OrderItem.getLineTotal() = (unitPrice \* qty) - discountAmount. Cộng tất cả để có totalAmount, sau đó cộng shippingFee.

- **Xóa giỏ sau checkout**:

  ```java
  cartItemRepository.deleteByCartId(cart.getId());
  cart.getItems().clear();
  ```

  - Giải thích: Xóa CartItem từ DB và clear collection để đảm bảo giỏ trống.

### 3. Kho hàng (Inventory) - ProductVariant.java & AdminVariantController.java

- **Field stock**:

  ```java
  @Column(name = "ton_kho")
  private int stock;
  ```

  - Giải thích: Lưu số lượng tồn kho cho từng variant. Được update trong checkout hoặc admin API.

- **Update stock qua admin**:

  ```java
  @PutMapping("/variants/{variantId}")
  public AdminVariantResponse update(@PathVariable Integer variantId, @RequestBody AdminVariantUpdateRequest request) {
      return adminVariantService.update(variantId, request);
  }
  ```

  - Giải thích: Admin có thể cập nhật stock qua DTO AdminVariantUpdateRequest (có field stock).

### 4. Tính tiền & Khuyến mãi (PromotionCalculator.java)

- **Validate promotion**:

  ```java
  if (!"ACTIVE".equalsIgnoreCase(p.getStatus())) return false;
  if (p.getStartAt() != null && now.isBefore(p.getStartAt())) return false;
  ```

  - Giải thích: Chỉ áp dụng nếu status ACTIVE và trong khoảng thời gian startAt - endAt.

- **Tính discount**:

  ```java
  switch (type) {
      case "PERCENT": {
          discount = lineSubTotal * (percent / 100.0);
          break;
      }
      case "AMOUNT": {
          discount = perUnit * qty;
          break;
      }
  }
  ```

  - Giải thích: PERCENT giảm trên tổng line, AMOUNT giảm per unit. Không vượt quá lineSubTotal.

### 5. Các pattern chung

- **@Transactional**: Đảm bảo DB operations atomic (e.g., checkout: validate + trừ stock + tạo order).
- **EntityManager.flush() & clear()**: Sau thay đổi collection (add/remove), flush để commit, clear để tránh stale data.
- **Validation**: Luôn check input (e.g., quantity > 0, stock đủ) trước xử lý.
- **Lazy Loading**: Entities dùng @ManyToOne(fetch = FetchType.LAZY) để load khi cần, tối ưu performance.

<parameter name="filePath">d:\FashionStore\DOCUMENTATION.md
