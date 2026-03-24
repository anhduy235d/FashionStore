import React, { useState } from "react";
import "../../../../styles/account.css";
import userApi from "../../../../api/userApi";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext";

const ChangePasswordPage = () => {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  if (!isLoggedIn) {
    navigate("/login");
  }

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");

    if (form.newPassword !== form.confirmPassword) {
      setErr("Mật khẩu mới và xác nhận mật khẩu không khớp.");
      return;
    }

    setLoading(true);
    try {
      await userApi.changePassword({
        oldPassword: form.oldPassword,
        newPassword: form.newPassword,
      });
      setMsg("Đổi mật khẩu thành công.");
      setForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error) {
      console.error("Lỗi đổi mật khẩu:", error);
      setErr(error.response?.data?.message || "Đổi mật khẩu thất bại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="account-wrapper">
      <div className="container">
        {/* Breadcrumb */}
        <div className="account-breadcrumb">
          <span>Trang chủ</span> &nbsp;/&nbsp;
          <Link to="/profile">Tài khoản</Link> &nbsp;/&nbsp;
          <span className="current">Đổi mật khẩu</span>
        </div>

        {/* Intro mini */}
        <div className="account-intro mb-3">
          <div className="account-intro-main">
            <div className="account-intro-icon">
              <i className="bi bi-shield-lock"></i>
            </div>
            <div>
              <div className="account-intro-text-title">
                Đổi mật khẩu tài khoản
              </div>
              <div className="account-intro-text-sub">
                Hãy sử dụng mật khẩu đủ mạnh để bảo vệ thông tin cá nhân và đơn
                hàng của bạn.
              </div>
            </div>
          </div>
          <div className="account-intro-extra d-none d-md-block">
            Gợi ý: Kết hợp chữ hoa, chữ thường, số và ký tự đặc biệt.
          </div>
        </div>

        <div className="row justify-content-center g-4">
          <div className="col-md-6">
            <div className="account-card">
              <h5 className="mb-3">Thay đổi mật khẩu</h5>

              {msg && (
                <div className="alert alert-success py-2 mb-3">{msg}</div>
              )}
              {err && <div className="alert alert-danger py-2 mb-3">{err}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="account-form-label">
                    Mật khẩu hiện tại
                  </label>
                  <input
                    type="password"
                    name="oldPassword"
                    className="form-control input-main"
                    value={form.oldPassword}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="account-form-label">Mật khẩu mới</label>
                  <input
                    type="password"
                    name="newPassword"
                    className="form-control input-main"
                    value={form.newPassword}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="account-form-label">
                    Xác nhận mật khẩu mới
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    className="form-control input-main"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-main w-100"
                  disabled={loading}
                >
                  {loading ? "Đang cập nhật..." : "Cập nhật mật khẩu"}
                </button>
              </form>

              <p className="mt-3 small text-muted mb-0">
                Sau khi đổi mật khẩu, lần đăng nhập tiếp theo bạn cần sử dụng
                mật khẩu mới.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangePasswordPage;
