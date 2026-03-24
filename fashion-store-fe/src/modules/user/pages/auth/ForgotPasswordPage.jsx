import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import authApi from "../../../../api/authApi";
import "../../../../styles/auth/auth-intro.css";
const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");
    setLoading(true);
    try {
      const res = await authApi.forgotPassword({ email });
      setMsg(res.data || "Đã gửi mã OTP. Vui lòng kiểm tra email của bạn.");
      navigate("/verify-otp", { state: { email } });
    } catch (error) {
      console.error(error);
      setErr(
        error.response?.data?.message || "Không gửi được OTP. Vui lòng thử lại."
      );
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
              <h3 className="fs-4 mb-2">Quên mật khẩu</h3>
              <p className="text-muted small mb-3">
                Nhập email của bạn, chúng mình sẽ gửi một mã OTP để giúp bạn đặt
                lại mật khẩu.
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
                    placeholder="nhapemail@example.com"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-main w-100"
                  disabled={loading}
                >
                  {loading ? "Đang gửi..." : "Gửi mã OTP"}
                </button>
              </form>

              <p className="mt-3 text-muted small">
                Nếu không thấy email, hãy kiểm tra thêm thư mục Spam / Quảng
                cáo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
