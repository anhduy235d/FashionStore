import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Header.css";

const Header = () => {
  const { user, logout, isLoggedIn } = useAuth() || {};

  return (
    <header className="main-header">
      <nav className="navbar navbar-expand-lg pastel-navbar container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <span className="brand-text text-uppercase me-2">Xĩn Fashion</span>
          <span className="brand-badge">Store</span>
        </Link>

        <button
          className="navbar-toggler pastel-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-3">
            <li className="nav-item">
              <NavLink className="nav-link" to="/shop">
                Shop
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/cart">
                Giỏ hàng
              </NavLink>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-3">
            {isLoggedIn ? (
              <>
                <span className="header-hello d-none d-md-inline">
                  👋 Xin chào, <strong>{user?.fullName}</strong>
                </span>
                <NavLink
                  to="/profile"
                  className="btn btn-outline-dark btn-sm header-btn-outline"
                >
                  <i className="bi bi-person-circle me-1"></i> Tài khoản
                </NavLink>
                <button
                  className="btn btn-sm header-btn-primary"
                  onClick={logout}
                >
                  Đăng xuất
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="btn btn-sm header-btn-outline">
                  Đăng nhập
                </NavLink>
                <NavLink
                  to="/register"
                  className="btn btn-sm header-btn-primary"
                >
                  Đăng ký
                </NavLink>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
