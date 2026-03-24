import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

const AdminSidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    "admin-nav-link" + (isActive ? " active" : "");

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-brand">
        <div className="admin-logo">FS</div>
        <div className="admin-brand-text">
          <div className="admin-brand-title">FashionStore</div>
          <div className="admin-brand-sub">Admin Panel</div>
        </div>
      </div>

      <div className="admin-user">
        <div className="admin-user-avatar">{(user?.fullName || "A")[0]}</div>
        <div className="admin-user-info">
          <div className="admin-user-name">{user?.fullName || "Admin"}</div>
          <div className="admin-user-role">{user?.role || "ADMIN"}</div>
        </div>
      </div>

      <nav className="admin-nav">
        <NavLink to="/admin" className={linkClass} end>
          <i className="bi bi-speedometer2 me-2"></i> Dashboard
        </NavLink>

        <div className="admin-nav-section">Catalog</div>
        <NavLink to="/admin/categories" className={linkClass}>
          <i className="bi bi-tags me-2"></i> Danh mục
        </NavLink>
        <NavLink to="/admin/colors" className={linkClass}>
          <i className="bi bi-palette me-2"></i> Màu sắc
        </NavLink>
        <NavLink to="/admin/sizes" className={linkClass}>
          <i className="bi bi-rulers me-2"></i> Kích cỡ
        </NavLink>
        <NavLink to="/admin/products" className={linkClass}>
          <i className="bi bi-box-seam me-2"></i> Sản phẩm
        </NavLink>

        <div className="admin-nav-section">Sales</div>
        <NavLink to="/admin/orders" className={linkClass}>
          <i className="bi bi-receipt me-2"></i> Đơn hàng
        </NavLink>
        <NavLink to="/admin/returns" className={linkClass}>
          <i className="bi bi-arrow-left-right me-2"></i> Đổi / Trả
        </NavLink>
        <NavLink to="/admin/promotions" className={linkClass}>
          <i className="bi bi-percent me-2"></i> Khuyến mãi
        </NavLink>
        <NavLink to="/admin/reviews" className={linkClass}>
          <i className="bi bi-star-half me-2"></i> Đánh giá
        </NavLink>
      </nav>
      <div className="admin-footer">
        <button className="btn btn-outline-black w-100" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right me-2"></i> Đăng xuất
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
