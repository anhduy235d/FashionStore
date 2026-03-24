import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authApi from "../../../../api/authApi";
import { useAuth } from "../../../../context/AuthContext";
import "../../../../styles/auth/auth-intro.css";
const RegisterPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    fullName: "",
    phone: "",
    duong: "",
    xa: "",
    huyen: "",
    tinh: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const payload = {
      ...form,
      phone: form.phone ? Number(form.phone) : null,
    };

    try {
      const res = await authApi.register(payload);
      login(res.data);
      navigate("/profile");
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Đăng ký thất bại. Vui lòng thử lại."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="container">
        <div className="row justify-content-center g-4">
          <div className="col-lg-9">
            <div className="card-soft">
              <div className="row g-4">
                {/* Cột trái: giới thiệu */}
                <div className="col-md-5">
                  <div className="auth-intro-box">
                    <div className="auth-intro-box-content">
                      <div className="auth-intro-icon-wrap">
                        <div className="auth-intro-icon-circle">
                          <i className="bi bi-gift"></i>
                        </div>
                        <span className="auth-intro-chip-text">
                          Thành viên mới
                        </span>
                      </div>

                      <h2 className="auth-intro-title">
                        Tạo tài khoản Fashion Store
                      </h2>
                      <p className="auth-intro-text">
                        Mua hàng, theo dõi đơn hàng và nhận thông báo bộ sưu tập
                        mới mỗi tuần.
                      </p>
                      <ul className="auth-intro-list">
                        <li>Voucher cho thành viên mới</li>
                        <li>Lịch sử mua hàng rõ ràng</li>
                        <li>Cập nhật xu hướng nhanh chóng</li>
                      </ul>
                    </div>
                    <div className="auth-intro-model"></div>
                  </div>
                </div>

                {/* Cột phải: form */}
                <div className="col-md-7">
                  <h3 className="fs-4 mb-2">Thông tin đăng ký</h3>

                  {error && (
                    <div className="alert alert-danger py-2 mb-3">{error}</div>
                  )}

                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-12">
                        <label className="form-label">Họ tên</label>
                        <input
                          name="fullName"
                          className="form-control input-main"
                          value={form.fullName}
                          onChange={handleChange}
                          placeholder="VD: Nguyễn Văn A"
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label">Email</label>
                        <input
                          type="email"
                          name="email"
                          className="form-control input-main"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="nhapemail@example.com"
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label">Số điện thoại</label>
                        <input
                          name="phone"
                          className="form-control input-main"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="Nhập số điện thoại"
                        />
                      </div>

                      <div className="col-12">
                        <label className="form-label">Mật khẩu</label>
                        <input
                          type="password"
                          name="password"
                          className="form-control input-main"
                          value={form.password}
                          onChange={handleChange}
                          placeholder="Tối thiểu 6 ký tự"
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label">Đường</label>
                        <input
                          name="duong"
                          className="form-control input-main"
                          value={form.duong}
                          onChange={handleChange}
                          placeholder="Số nhà, tên đường"
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label">Xã / Phường</label>
                        <input
                          name="xa"
                          className="form-control input-main"
                          value={form.xa}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label">Huyện / Quận</label>
                        <input
                          name="huyen"
                          className="form-control input-main"
                          value={form.huyen}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label">Tỉnh / Thành phố</label>
                        <input
                          name="tinh"
                          className="form-control input-main"
                          value={form.tinh}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-main w-100 mt-3"
                      disabled={loading}
                    >
                      {loading ? "Đang xử lý..." : "Đăng ký"}
                    </button>
                  </form>

                  <p className="mt-3 small text-center">
                    Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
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

export default RegisterPage;
