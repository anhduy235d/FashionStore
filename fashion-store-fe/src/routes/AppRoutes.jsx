import React from "react";
import { Routes, Route } from "react-router-dom";

import UserLayout from "../layouts/user/UserLayout";
import NotFoundPage from "../modules/user/pages/misc/NotFoundPage";

// ===== USER =====
import HomePage from "../modules/user/pages/shop/HomePage";
import ShopPage from "../modules/user/pages/shop/ShopPage";
import ProductDetailPage from "../modules/user/pages/product/ProductDetailPage";
import CartPage from "../modules/user/pages/cart/CartPage";

import LoginPage from "../modules/user/pages/auth/LoginPage";
import RegisterPage from "../modules/user/pages/auth/RegisterPage";
import ForgotPasswordPage from "../modules/user/pages/auth/ForgotPasswordPage";
import VerifyOtpPage from "../modules/user/pages/auth/VerifyOtpPage";
import ResetPasswordPage from "../modules/user/pages/auth/ResetPasswordPage";

import ProfilePage from "../modules/user/pages/account/ProfilePage";
import ChangePasswordPage from "../modules/user/pages/account/ChangePasswordPage";

import CheckoutPage from "../modules/user/pages/order/CheckoutPage";
import OrderSuccessPage from "../modules/user/pages/order/OrderSuccessPage";

import MyOrdersPage from "../modules/user/pages/order/MyOrdersPage";
import MyOrderDetailPage from "../modules/user/pages/order/MyOrderDetailPage";

import ReturnCreatePage from "../modules/user/pages/returns/ReturnCreatePage";
import MyReturnsPage from "../modules/user/pages/returns/MyReturnsPage";
import MyReturnDetailPage from "../modules/user/pages/returns/MyReturnDetailPage";

import MomoReturnPage from "../modules/user/pages/order/MomoReturnPage";
import VnpayReturnPage from "../modules/user/pages/order/VnpayReturnPage";

// ===== ADMIN =====
import RequireAdmin from "./RequireAdmin";
import AdminLayout from "../modules/admin/layout/AdminLayout";

import AdminDashboardPage from "../modules/admin/pages/AdminDashboardPage";
import AdminCategoryPage from "../modules/admin/pages/AdminCategoryPage";
import AdminColorPage from "../modules/admin/pages/AdminColorPage";
import AdminSizePage from "../modules/admin/pages/AdminSizePage";
import AdminProductPage from "../modules/admin/pages/AdminProductPage";
import AdminProductForm from "../modules/admin/pages/AdminProductForm";
import AdminProductVariantsPage from "../modules/admin/pages/AdminProductVariantsPage";

import AdminOrderPage from "../modules/admin/pages/AdminOrderPage";
import AdminOrderDetailPage from "../modules/admin/pages/AdminOrderDetailPage";

import AdminReturnListPage from "../modules/admin/returns/AdminReturnListPage";
import AdminReturnDetailPage from "../modules/admin/returns/AdminReturnDetailPage";

import AdminPromotionListPage from "../modules/admin/pages/AdminPromotionListPage";
import AdminPromotionFormPage from "../modules/admin/pages/AdminPromotionFormPage";

import AdminReviewPage from "../modules/admin/pages/AdminReviewPage";

const AppRoutes = () => {
  return (
    <Routes>
      {/* ================= USER ================= */}
      <Route element={<UserLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/verify-otp" element={<VerifyOtpPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/change-password" element={<ChangePasswordPage />} />

        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-success/:id" element={<OrderSuccessPage />} />

        <Route path="/my-orders" element={<MyOrdersPage />} />
        <Route path="/my-orders/:id" element={<MyOrderDetailPage />} />
        <Route path="/my-orders/:id/return" element={<ReturnCreatePage />} />

        <Route path="/my-returns" element={<MyReturnsPage />} />
        <Route path="/my-returns/:id" element={<MyReturnDetailPage />} />

        <Route path="/momo-return" element={<MomoReturnPage />} />
        <Route path="/vnpay-return" element={<VnpayReturnPage />} />
      </Route>

      {/* ================= ADMIN ================= */}
      <Route path="/admin" element={<RequireAdmin />}>
        <Route element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />

          <Route path="categories" element={<AdminCategoryPage />} />
          <Route path="colors" element={<AdminColorPage />} />
          <Route path="sizes" element={<AdminSizePage />} />

          <Route path="products" element={<AdminProductPage />} />
          <Route
            path="products/new"
            element={<AdminProductForm mode="create" />}
          />
          <Route
            path="products/:id/edit"
            element={<AdminProductForm mode="edit" />}
          />
          <Route
            path="products/:id/variants"
            element={<AdminProductVariantsPage />}
          />

          <Route path="orders" element={<AdminOrderPage />} />
          <Route path="orders/:id" element={<AdminOrderDetailPage />} />

          <Route path="returns" element={<AdminReturnListPage />} />
          <Route path="returns/:id" element={<AdminReturnDetailPage />} />

          <Route path="promotions" element={<AdminPromotionListPage />} />
          <Route path="promotions/new" element={<AdminPromotionFormPage />} />
          <Route
            path="promotions/:id/edit"
            element={<AdminPromotionFormPage />}
          />

          <Route path="reviews" element={<AdminReviewPage />} />
        </Route>
      </Route>

      {/* ================= 404 ================= */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
