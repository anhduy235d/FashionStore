import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import authApi from "../../../../api/authApi";
import "../../../../styles/auth/auth-intro.css";
const ResetPasswordPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const emailFromState = location.state?.email || "";
  const otpFromState = location.state?.otp || "";

  const [email, setEmail] = useState(emailFromState);
  const [otp, setOtp] = useState(otpFromState);
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");
    setLoading(true);
    try {
      const res = await authApi.resetPassword({ email, otp, newPassword });
      setMsg(res.data || "Đổi mật khẩu thành công.");
      navigate("/login");
    } catch (error) {
      console.error(error);
      setErr(error.response?.data?.message || "Đổi mật khẩu thất bại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="container">
        <div className="row justify-content-center g-4">
          <div className="col-md-6">
            <div className="card-soft">
              <h3 className="fs-4 mb-2">Tạo mật khẩu mới</h3>
              <p className="text-muted small mb-3">
                Xác nhận lại email, mã OTP và nhập mật khẩu mới cho tài khoản
                của bạn.
              </p>

              {msg && (
                <div className="alert alert-success py-2 mb-3">{msg}</div>
              )}
              {err && <div className="alert alert-danger py-2 mb-3">{err}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control input-main"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Mã OTP</label>
                  <input
                    className="form-control input-main"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Mật khẩu mới</label>
                  <input
                    type="password"
                    className="form-control input-main"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Nhập mật khẩu mới"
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

              <p className="mt-3 text-muted small">
                Sau khi thay đổi, hãy đăng nhập lại bằng mật khẩu mới của bạn.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
