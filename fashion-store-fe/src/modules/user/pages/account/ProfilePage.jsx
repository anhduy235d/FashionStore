import React, { useEffect, useState } from "react";
import "../../../../styles/account.css";
import userApi from "../../../../api/userApi";

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext";

const ProfilePage = () => {
  const { isLoggedIn, user } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // trạng thái edit
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    fullName: "",
    phone: "",
    duong: "",
    xa: "",
    huyen: "",
    tinh: "",
  });
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");

  useEffect(() => {
    if (!isLoggedIn) {
      setProfile(null);
      setLoading(false);
      navigate("/login");
      return;
    }

    const fetchProfile = async () => {
      try {
        setLoading(true);
        setErr("");
        setProfile(null); // ✅ clear để tránh show dữ liệu cũ
        const res = await userApi.getProfile();
        setProfile(res.data);

        setEditForm({
          fullName: res.data.fullName || "",
          phone: res.data.phone != null ? String(res.data.phone) : "",
          duong: res.data.duong || "",
          xa: res.data.xa || "",
          huyen: res.data.huyen || "",
          tinh: res.data.tinh || "",
        });
      } catch (error) {
        setErr(
          error.response?.data?.message || "Không tải được thông tin tài khoản."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [isLoggedIn, user?.email, navigate]);

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleStartEdit = () => {
    if (profile) {
      setEditForm({
        fullName: profile.fullName || "",
        phone: profile.phone != null ? String(profile.phone) : "",
        duong: profile.duong || "",
        xa: profile.xa || "",
        huyen: profile.huyen || "",
        tinh: profile.tinh || "",
      });
    }
    setSaveMsg("");
    setErr("");
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    if (profile) {
      setEditForm({
        fullName: profile.fullName || "",
        phone: profile.phone != null ? String(profile.phone) : "",
        duong: profile.duong || "",
        xa: profile.xa || "",
        huyen: profile.huyen || "",
        tinh: profile.tinh || "",
      });
    }
    setIsEditing(false);
    setSaveMsg("");
  };

  const handleSubmitEdit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveMsg("");
    setErr("");

    const payload = {
      fullName: editForm.fullName,
      phone: editForm.phone ? Number(editForm.phone) : null,
      duong: editForm.duong,
      xa: editForm.xa,
      huyen: editForm.huyen,
      tinh: editForm.tinh,
    };

    try {
      const res = await userApi.updateProfile(payload);
      setProfile(res.data);
      setIsEditing(false);
      setSaveMsg("Cập nhật thông tin thành công.");
    } catch (error) {
      console.error("Lỗi cập nhật profile:", error);
      setErr(error.response?.data?.message || "Cập nhật thông tin thất bại.");
    } finally {
      setSaving(false);
    }
  };

  const renderAddress = () => {
    if (!profile) return "";
    const parts = [
      profile.duong,
      profile.xa,
      profile.huyen,
      profile.tinh,
    ].filter(Boolean);
    return parts.length > 0 ? parts.join(", ") : "Chưa cập nhật";
  };

  return (
    <div className="account-wrapper">
      <div className="container">
        {/* Breadcrumb */}
        <div className="account-breadcrumb">
          <span>Trang chủ</span> &nbsp;/&nbsp;
          <span className="current">Tài khoản của tôi</span>
        </div>

        {/* Intro mini */}
        <div className="account-intro mb-3">
          <div className="account-intro-main">
            <div className="account-intro-icon">
              <i className="bi bi-person-heart"></i>
            </div>
            <div>
              <div className="account-intro-text-title">
                Xin chào, {profile?.fullName || "Khách hàng"}
              </div>
              <div className="account-intro-text-sub">
                Quản lý thông tin cá nhân, địa chỉ và cài đặt bảo mật của bạn.
              </div>
            </div>
          </div>
          <div className="account-intro-extra d-none d-md-block">
            Giữ thông tin chính xác để nhận ưu đãi và giao hàng nhanh hơn 💌
          </div>
        </div>

        {/* Nội dung chính */}
        <div className="row g-4">
          {/* Cột thông tin + edit */}
          <div className="col-md-7">
            <div className="account-card">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h5 className="mb-0">Thông tin cá nhân</h5>
                {!loading && !isEditing && (
                  <button
                    type="button"
                    className="btn btn-sm btn-main"
                    onClick={handleStartEdit}
                  >
                    <i className="bi bi-pencil-square me-1"></i>
                    Chỉnh sửa hồ sơ
                  </button>
                )}
              </div>

              {loading ? (
                <p className="text-muted small mb-0">Đang tải...</p>
              ) : err && !isEditing ? (
                <div className="alert alert-danger py-2">{err}</div>
              ) : (
                <>
                  {saveMsg && (
                    <div className="alert alert-success py-2 mb-3">
                      {saveMsg}
                    </div>
                  )}
                  {err && isEditing && (
                    <div className="alert alert-danger py-2 mb-3">{err}</div>
                  )}

                  {isEditing ? (
                    <form onSubmit={handleSubmitEdit}>
                      <div className="mb-3">
                        <label className="account-form-label">Họ tên</label>
                        <input
                          name="fullName"
                          className="form-control input-main"
                          value={editForm.fullName}
                          onChange={handleEditChange}
                          required
                        />
                      </div>

                      <div className="mb-3">
                        <label className="account-form-label">
                          Số điện thoại
                        </label>
                        <input
                          name="phone"
                          className="form-control input-main"
                          value={editForm.phone}
                          onChange={handleEditChange}
                        />
                      </div>

                      <div className="mb-3">
                        <label className="account-form-label">Đường</label>
                        <input
                          name="duong"
                          className="form-control input-main"
                          value={editForm.duong}
                          onChange={handleEditChange}
                          placeholder="Số nhà, tên đường"
                        />
                      </div>

                      <div className="row g-3 mb-2">
                        <div className="col-md-6">
                          <label className="account-form-label">
                            Xã / Phường
                          </label>
                          <input
                            name="xa"
                            className="form-control input-main"
                            value={editForm.xa}
                            onChange={handleEditChange}
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="account-form-label">
                            Huyện / Quận
                          </label>
                          <input
                            name="huyen"
                            className="form-control input-main"
                            value={editForm.huyen}
                            onChange={handleEditChange}
                          />
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="account-form-label">
                          Tỉnh / Thành phố
                        </label>
                        <input
                          name="tinh"
                          className="form-control input-main"
                          value={editForm.tinh}
                          onChange={handleEditChange}
                        />
                      </div>

                      <div className="d-flex justify-content-end gap-2 mt-2">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                          onClick={handleCancelEdit}
                          disabled={saving}
                        >
                          Hủy
                        </button>
                        <button
                          type="submit"
                          className="btn btn-sm btn-main"
                          disabled={saving}
                        >
                          {saving ? "Đang lưu..." : "Lưu thay đổi"}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className="mb-2">
                        <div className="account-field-label">Họ tên</div>
                        <div className="account-field-value">
                          {profile?.fullName}
                        </div>
                      </div>

                      <div className="account-field-divider" />

                      <div className="mb-2">
                        <div className="account-field-label">Email</div>
                        <div className="account-field-value">
                          {profile?.email}
                        </div>
                      </div>

                      <div className="account-field-divider" />

                      <div className="mb-2">
                        <div className="account-field-label">Số điện thoại</div>
                        <div className="account-field-value">
                          {profile?.phone || "Chưa cập nhật"}
                        </div>
                      </div>

                      <div className="account-field-divider" />

                      <div className="mb-2">
                        <div className="account-field-label">Địa chỉ</div>
                        <div className="account-field-value">
                          {renderAddress()}
                        </div>
                      </div>

                      <div className="account-field-divider" />

                      <div className="mb-2">
                        <div className="account-field-label">Quyền</div>
                        <div className="account-field-value">
                          {profile?.role || "USER"}
                        </div>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Cột phải: bảo mật & đổi mật khẩu */}
          <div className="col-md-5">
            <div className="account-card">
              <h5 className="mb-3">Bảo mật & cài đặt</h5>
              <p className="text-muted small mb-3">
                Đổi mật khẩu định kỳ giúp tài khoản của bạn an toàn hơn.
              </p>
              <Link to="/change-password" className="btn btn-main w-100 mb-2">
                <i className="bi bi-shield-lock me-1"></i>
                Đổi mật khẩu
              </Link>
              <Link
                to="/my-orders"
                className="btn btn-outline-secondary w-100 btn-sm mt-2"
              >
                <i className="bi bi-receipt me-1"></i>
                Đơn hàng của tôi
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
