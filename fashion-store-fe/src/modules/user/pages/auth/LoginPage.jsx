import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authApi from "../../../../api/authApi";
import { useAuth } from "../../../../context/AuthContext";
import "../../../../styles/auth/auth-intro.css";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const res = await authApi.login(form);

      // res.data = AuthResponse: { accessToken, email, fullName, role, ... }
      login(res.data);

      const role = res.data?.role;
      if (role === "ADMIN") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/profile", { replace: true });
      }
    } catch (error) {
      console.error(error);
      setErr(error.response?.data?.message || "Đăng nhập thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="container">
        <div className="row justify-content-center g-4">
          <div className="col-lg-8">
            <div className="row g-4">
              {/* Cột trái: giới thiệu */}
              <div className="col-md-5">
                <div className="auth-intro-box">
                  <div className="auth-intro-box-content">
                    <div className="auth-intro-icon-wrap">
                      <div className="auth-intro-icon-circle">
                        <i className="bi bi-bag-heart"></i>
                      </div>
                      <span className="auth-intro-chip-text">
                        Thời trang mỗi ngày
                      </span>
                    </div>

                    <h2 className="auth-intro-title">
                      Đăng nhập để trải nghiệm tốt hơn
                    </h2>
                    <p className="auth-intro-text">
                      Theo dõi đơn hàng, lưu sản phẩm yêu thích và nhận ưu đãi
                      riêng dành cho bạn.
                    </p>
                    <ul className="auth-intro-list">
                      <li>Giao hàng nhanh toàn quốc</li>
                      <li>Đổi trả trong 7 ngày</li>
                      <li>Ưu đãi thành viên mỗi tuần</li>
                    </ul>
                  </div>

                  <div className="auth-intro-model"></div>
                </div>
              </div>

              {/* Cột phải: form */}
              <div className="col-md-7">
                <div className="card-soft">
                  <h3 className="fs-4 mb-2">Đăng nhập</h3>
                  <p className="text-muted small mb-3">
                    Nhập email và mật khẩu để tiếp tục.
                  </p>

                  {err && (
                    <div className="alert alert-danger py-2" role="alert">
                      {err}
                    </div>
                  )}

                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-control input-main"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="nhapemail@example.com"
                        required
                      />
                    </div>

                    <div className="mb-2">
                      <label className="form-label">Mật khẩu</label>
                      <input
                        type="password"
                        className="form-control input-main"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Nhập mật khẩu"
                        required
                      />
                    </div>

                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <small className="text-muted">
                        <i className="bi bi-lock-fill me-1"></i>Thông tin của
                        bạn được bảo mật.
                      </small>
                      <Link to="/forgot-password" className="small">
                        Quên mật khẩu?
                      </Link>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-main w-100"
                      disabled={loading}
                    >
                      {loading ? "Đang xử lý..." : "Đăng nhập"}
                    </button>
                  </form>

                  <p className="mt-3 small text-center">
                    Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
