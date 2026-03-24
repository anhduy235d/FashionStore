import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="main-footer mt-5">
      <div className="footer-gradient">
        <div className="container py-4">
          <div className="row gy-4">
            <div className="col-md-4">
              <h5 className="footer-title">Xĩn Fashion Store</h5>
              <p className="footer-text mb-1">
                Website bán quần áo thời trang với phong cách hiện đại, trẻ
                trung.
              </p>
              <small className="footer-text-muted">
                © {new Date().getFullYear()} Xĩn Fashion Store.
              </small>
            </div>

            <div className="col-md-4">
              <h6 className="footer-subtitle">Liên kết nhanh</h6>
              <ul className="list-unstyled footer-links">
                <li>
                  <Link to="/shop">Shop</Link>
                </li>
                <li>
                  <Link to="/cart">Giỏ hàng</Link>
                </li>
                <li>
                  <Link to="/profile">Tài khoản</Link>
                </li>
              </ul>
            </div>

            <div className="col-md-4">
              <h6 className="footer-subtitle">Liên hệ</h6>
              <p className="footer-text mb-1">
                <i className="bi bi-telephone-fill me-2"></i>0865 006 929
              </p>
              <p className="footer-text mb-1">
                <i className="bi bi-envelope-fill me-2"></i>
                ngocanhduy235@gmail.com
              </p>
              <p className="footer-text mb-0">
                <i className="bi bi-geo-alt-fill me-2"></i>Hồ Chí Minh, Việt Nam
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
