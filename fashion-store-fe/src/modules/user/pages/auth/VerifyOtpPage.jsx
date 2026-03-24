import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import authApi from "../../../../api/authApi";
import "../../../../styles/auth/auth-intro.css";
const VerifyOtpPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const emailFromState = location.state?.email || "";

  const [email, setEmail] = useState(emailFromState);
  const [otp, setOtp] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const [resendLoading, setResendLoading] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);

  useEffect(() => {
    if (resendCountdown <= 0) return;
    const intervalId = setInterval(() => {
      setResendCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [resendCountdown]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");
    setLoading(true);
    try {
      const res = await authApi.verifyOtp({ email, otp });
      setMsg(res.data || "OTP hợp lệ");
      navigate("/reset-password", { state: { email, otp } });
    } catch (error) {
      console.error(error);
      setErr(
        error.response?.data?.message || "OTP không hợp lệ. Vui lòng thử lại."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!email) {
      setErr("Vui lòng nhập email trước khi gửi lại OTP");
      return;
    }
    setErr("");
    setMsg("");
    setResendLoading(true);
    try {
      const res = await authApi.forgotPassword({ email });
      setMsg(res.data || "Đã gửi lại OTP, vui lòng kiểm tra email.");
      setResendCountdown(60);
    } catch (error) {
      console.error(error);
      setErr(
        error.response?.data?.message || "Không gửi được OTP, thử lại sau."
      );
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="container">
        <div className="row justify-content-center g-4">
          <div className="col-md-6">
            <div className="card-soft">
              <h3 className="fs-4 mb-2">Xác nhận mã OTP</h3>
              <p className="text-muted small mb-3">
                Mã OTP gồm 6 chữ số đã được gửi tới email của bạn. Vui lòng nhập
                lại bên dưới.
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
                    placeholder="Nhập 6 chữ số OTP"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-main w-100"
                  disabled={loading}
                >
                  {loading ? "Đang kiểm tra..." : "Xác nhận OTP"}
                </button>
              </form>

              <div className="mt-3 d-flex justify-content-between align-items-center">
                <span className="small text-muted">Không nhận được mã?</span>
                <button
                  type="button"
                  className="btn btn-link btn-sm text-decoration-none"
                  onClick={handleResendOtp}
                  disabled={resendLoading || resendCountdown > 0}
                >
                  {resendCountdown > 0
                    ? `Gửi lại sau ${resendCountdown}s`
                    : "Gửi lại OTP"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtpPage;
