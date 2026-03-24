import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import cartApi from "../../../../api/cartApi";
import orderApi from "../../../../api/orderApi";
import shippingApi from "../../../../api/shippingApi";
import axiosClient from "../../../../api/axiosClient";
import { useAuth } from "../../../../context/AuthContext";
import "../../../../styles/checkout.css";

const CheckoutPage = () => {
  const { isLoggedIn, user } = useAuth();
  const navigate = useNavigate();

  const [cart, setCart] = useState({
    items: [],
    totalQuantity: 0,
    totalAmount: 0,
  });
  const [loadingCart, setLoadingCart] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState("");

  // ✅ form: tách "ID GHN" ra riêng
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    duong: "",

    // GHN selection
    provinceId: "",
    districtId: "",
    wardCode: "",

    paymentMethodId: "",
    tinhText: "", // optional: để hiển thị / lưu DB theo ý bạn
    huyenText: "", // optional
    xaText: "", // optional
  });

  // ===== PROMO (giữ nguyên) =====
  const [promoCode, setPromoCode] = useState("");
  const [promoLoading, setPromoLoading] = useState(false);
  const [promo, setPromo] = useState(null);
  const [promoErr, setPromoErr] = useState("");

  const formatPrice = (price) => {
    if (price == null) return "0₫";
    return Number(price).toLocaleString("vi-VN") + "₫";
  };

  useEffect(() => {
    if (!isLoggedIn) navigate("/login", { replace: true });
  }, [isLoggedIn, navigate]);

  useEffect(() => {
    if (user?.email) {
      setForm((prev) => ({ ...prev, email: prev.email || user.email }));
    }
  }, [user?.email]);

  const fetchCart = async () => {
    try {
      setLoadingCart(true);
      setErr("");
      const res = await cartApi.getCart();
      setCart(res.data);
    } catch (e) {
      console.error(e);
      setErr("Không tải được giỏ hàng để thanh toán.");
    } finally {
      setLoadingCart(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const isEmpty = !cart?.items || cart.items.length === 0;

  // ====== LOAD ADDRESS LISTS (Province/District/Ward) ======
  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [wards, setWards] = useState([]);

  const [addrLoading, setAddrLoading] = useState(false);

  const loadProvinces = async () => {
    try {
      setAddrLoading(true);
      const res = await shippingApi.getProvinces();
      setProvinces(res.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setAddrLoading(false);
    }
  };

  const loadDistricts = async (provinceId) => {
    try {
      setAddrLoading(true);
      const res = await shippingApi.getDistricts(provinceId);
      setDistricts(res.data || []);
    } catch (e) {
      console.error(e);
      setDistricts([]);
    } finally {
      setAddrLoading(false);
    }
  };

  const loadWards = async (districtId) => {
    try {
      setAddrLoading(true);
      const res = await shippingApi.getWards(districtId);
      setWards(res.data || []);
    } catch (e) {
      console.error(e);
      setWards([]);
    } finally {
      setAddrLoading(false);
    }
  };

  useEffect(() => {
    loadProvinces();
  }, []);

  // Khi chọn tỉnh -> reset huyện/xã và load huyện
  useEffect(() => {
    if (!form.provinceId) {
      setDistricts([]);
      setWards([]);
      return;
    }
    loadDistricts(Number(form.provinceId));
    // reset district/ward
    setForm((prev) => ({
      ...prev,
      districtId: "",
      wardCode: "",
      huyenText: "",
      xaText: "",
    }));
  }, [form.provinceId]);

  // Khi chọn huyện -> reset xã và load xã
  useEffect(() => {
    if (!form.districtId) {
      setWards([]);
      return;
    }
    loadWards(Number(form.districtId));
    setForm((prev) => ({ ...prev, wardCode: "", xaText: "" }));
  }, [form.districtId]);

  // ====== SHIPPING FEE (GHN) ======
  const [shippingFee, setShippingFee] = useState(0);
  const [shippingLoading, setShippingLoading] = useState(false);

  // Debounce để tránh gọi liên tục
  const feeTimerRef = useRef(null);

  const fetchShippingFee = async () => {
    try {
      setShippingLoading(true);

      const toDistrictId = Number(form.districtId);
      const toWardCode = form.wardCode;

      if (!toDistrictId || !toWardCode) {
        setShippingFee(0);
        return;
      }

      const payload = {
        toDistrictId: Number(form.districtId),
        toWardCode: form.wardCode,
        totalQuantity: Number(cart.totalQuantity || 1),
      };

      const res = await shippingApi.calcFee(payload);
      setShippingFee(Number(res.data?.shippingFee || 0));
    } catch (e) {
      console.error("Không lấy được phí ship:", e);
      setShippingFee(0);
    } finally {
      setShippingLoading(false);
    }
  };

  useEffect(() => {
    // chỉ tính khi có đủ dữ liệu và giỏ hàng có hàng
    if (!form.districtId || !form.wardCode || isEmpty) return;

    if (feeTimerRef.current) clearTimeout(feeTimerRef.current);
    feeTimerRef.current = setTimeout(() => {
      fetchShippingFee();
    }, 400);

    return () => {
      if (feeTimerRef.current) clearTimeout(feeTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.districtId, form.wardCode, cart.totalQuantity, cart.totalAmount]);

  // ===== PROMO (giữ nguyên logic của bạn) =====
  const discountAmount = useMemo(() => {
    const subtotal = Number(cart?.totalAmount ?? 0);
    if (!promo || subtotal <= 0) return 0;

    const type = String(promo.discountType || "").toUpperCase();
    const value = Number(promo.value ?? 0);
    if (!value || value <= 0) return 0;

    let discount = 0;
    if (type === "PERCENT") {
      const percent = Math.max(0, Math.min(100, value));
      discount = (subtotal * percent) / 100;
    } else if (type === "AMOUNT") {
      discount = value;
    }

    if (discount > subtotal) discount = subtotal;
    return Math.round(discount);
  }, [cart?.totalAmount, promo]);

  const grandTotal = useMemo(() => {
    const subtotal = Number(cart?.totalAmount ?? 0);
    return subtotal - discountAmount + shippingFee;
  }, [cart?.totalAmount, discountAmount, shippingFee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!form.fullName.trim()) return "Vui lòng nhập tên người nhận.";
    if (!form.phone.trim()) return "Vui lòng nhập số điện thoại người nhận.";
    if (!form.duong.trim()) return "Vui lòng nhập đường/số nhà.";
    if (!form.provinceId || !form.districtId || !form.wardCode) {
      return "Vui lòng chọn Tỉnh/Thành, Quận/Huyện, Phường/Xã để tính phí ship.";
    }
    if (isEmpty) return "Giỏ hàng đang trống.";
    return "";
  };

  const applyPromotion = async () => {
    const code = promoCode.trim();
    if (!code) {
      setPromoErr("Vui lòng nhập mã khuyến mãi.");
      return;
    }

    try {
      setPromoLoading(true);
      setPromoErr("");

      const res = await axiosClient.get("/promotions/validate", {
        params: { code },
      });

      setPromo(res.data);
    } catch (e) {
      console.error("Validate promo error:", e);
      setPromo(null);
      setPromoErr(
        e.response?.data?.message ||
          "Mã khuyến mãi không hợp lệ hoặc đã hết hạn.",
      );
    } finally {
      setPromoLoading(false);
    }
  };

  const removePromotion = () => {
    setPromo(null);
    setPromoErr("");
    setPromoCode("");
  };

  const handleSubmit = async () => {
    const msg = validate();
    if (msg) {
      setErr(msg);
      return;
    }

    try {
      setSubmitting(true);
      setErr("");

      const payload = {
        paymentMethodId: form.paymentMethodId
          ? Number(form.paymentMethodId)
          : null,
        fullName: form.fullName,
        phone: form.phone,
        email: form.email || null,
        duong: form.duong,

        // Bạn có thể lưu text vào DB như cũ:
        xa: form.xaText || null,
        huyen: form.huyenText || null,
        tinh: form.tinhText || null,

        // ship fee tính từ GHN
        shippingFee: shippingFee,

        promotionCode: promo?.name || promoCode.trim() || null,
      };

      const res = await orderApi.checkout(payload);
      const orderId = res.data?.orderId ?? res.data?.id;

      if (!orderId) throw new Error("Không tạo được đơn hàng");

      if (!form.paymentMethodId || Number(form.paymentMethodId) === 1) {
        await cartApi.clear();
        navigate(`/order-success/${orderId}`);
        return;
      }

      if (Number(form.paymentMethodId) === 2) {
        const momoRes = await orderApi.createMomoPayment(orderId);
        window.location.href = momoRes.data.payUrl;
        return;
      }

      if (Number(form.paymentMethodId) === 3) {
        const vnpayRes = await orderApi.createVnpayPayment(orderId);
        window.location.href = vnpayRes.data.payUrl;
        return;
      }
    } catch (e) {
      console.error(e);
      setErr(
        e.response?.data?.message || "Thanh toán thất bại. Vui lòng thử lại.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingCart) {
    return (
      <div className="checkout-wrapper">
        <div className="container">
          <p className="text-muted">Đang tải dữ liệu thanh toán...</p>
        </div>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="checkout-wrapper">
        <div className="container">
          <div className="card-soft text-center py-4 mt-4">
            <h5 className="mb-2">Giỏ hàng đang trống</h5>
            <p className="text-muted mb-3 small">
              Bạn hãy thêm sản phẩm vào giỏ trước khi tiến hành đặt hàng.
            </p>
            <Link to="/shop" className="btn btn-main">
              Quay lại mua sắm
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-wrapper">
      <div className="container">
        <div className="checkout-breadcrumb">
          <Link to="/" className="bd-link">
            Trang chủ
          </Link>
          <span> / </span>
          <Link to="/cart" className="bd-link">
            Giỏ hàng
          </Link>
          <span> / </span>
          <span className="current">Thanh toán</span>
        </div>

        <div className="checkout-head">
          <h2 className="checkout-title">Tiến hành đặt hàng</h2>
          <p className="checkout-subtitle">
            Điền thông tin người nhận và kiểm tra đơn hàng trước khi xác nhận.
          </p>
        </div>

        {err && <div className="alert alert-danger">{err}</div>}

        <div className="row g-4">
          <div className="col-lg-7">
            <div className="card-soft checkout-card">
              <h5 className="mb-3">Thông tin người nhận</h5>

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Họ và tên</label>
                  <input
                    className="form-control input-main"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Nguyễn Văn A"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Số điện thoại</label>
                  <input
                    className="form-control input-main"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="090xxxxxxx"
                  />
                </div>

                <div className="col-12">
                  <label className="form-label">Email</label>
                  <input
                    className="form-control input-main"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                  />
                </div>

                <div className="col-12">
                  <label className="form-label">Địa chỉ (Đường/Số nhà)</label>
                  <input
                    className="form-control input-main"
                    name="duong"
                    value={form.duong}
                    onChange={handleChange}
                    placeholder="12 Nguyễn Trãi"
                  />
                </div>

                {/* ✅ Tỉnh/Thành */}
                <div className="col-md-4">
                  <label className="form-label">Tỉnh/Thành</label>
                  <select
                    className="form-select input-main"
                    value={form.provinceId}
                    onChange={(e) => {
                      const id = e.target.value;
                      const p = provinces.find(
                        (x) => String(x.ProvinceID) === String(id),
                      );
                      setForm((prev) => ({
                        ...prev,
                        provinceId: id,
                        tinhText: p?.ProvinceName || "",
                      }));
                    }}
                    disabled={addrLoading}
                  >
                    <option value="">-- Chọn --</option>
                    {provinces.map((p) => (
                      <option key={p.ProvinceID} value={p.ProvinceID}>
                        {p.ProvinceName}
                      </option>
                    ))}
                  </select>
                </div>

                {/* ✅ Quận/Huyện */}
                <div className="col-md-4">
                  <label className="form-label">Quận/Huyện</label>
                  <select
                    className="form-select input-main"
                    value={form.districtId}
                    onChange={(e) => {
                      const id = e.target.value;
                      const d = districts.find(
                        (x) => String(x.DistrictID) === String(id),
                      );
                      setForm((prev) => ({
                        ...prev,
                        districtId: id,
                        huyenText: d?.DistrictName || "",
                      }));
                    }}
                    disabled={!form.provinceId || addrLoading}
                  >
                    <option value="">-- Chọn --</option>
                    {districts.map((d) => (
                      <option key={d.DistrictID} value={d.DistrictID}>
                        {d.DistrictName}
                      </option>
                    ))}
                  </select>
                </div>

                {/* ✅ Phường/Xã */}
                <div className="col-md-4">
                  <label className="form-label">Phường/Xã</label>
                  <select
                    className="form-select input-main"
                    value={form.wardCode}
                    onChange={(e) => {
                      const code = e.target.value;
                      const w = wards.find(
                        (x) => String(x.WardCode) === String(code),
                      );
                      setForm((prev) => ({
                        ...prev,
                        wardCode: code,
                        xaText: w?.WardName || "",
                      }));
                    }}
                    disabled={!form.districtId || addrLoading}
                  >
                    <option value="">-- Chọn --</option>
                    {wards.map((w) => (
                      <option key={w.WardCode} value={w.WardCode}>
                        {w.WardName}
                      </option>
                    ))}
                  </select>
                </div>

                {/* ✅ Payment */}
                <div className="col-12">
                  <label className="form-label">
                    Phương thức thanh toán (tuỳ chọn)
                  </label>
                  <select
                    className="form-select input-main"
                    name="paymentMethodId"
                    value={form.paymentMethodId}
                    onChange={handleChange}
                  >
                    <option value="">-- Chọn --</option>
                    <option value="1">COD (Thanh toán khi nhận hàng)</option>
                    <option value="2">MoMo</option>
                    <option value="3">VNPAY</option>
                  </select>
                </div>

                {/* ✅ Promo */}
                <div className="col-12 mt-2">
                  <label className="form-label">Mã khuyến mãi</label>
                  <div className="d-flex gap-2">
                    <input
                      className="form-control input-main"
                      value={promoCode}
                      onChange={(e) => {
                        setPromoCode(e.target.value);
                        setPromoErr("");
                      }}
                      placeholder="Nhập tên khuyến mãi (VD: NOEL2025)"
                      disabled={!!promo}
                    />
                    {!promo ? (
                      <button
                        type="button"
                        className="btn btn-outline-dark"
                        onClick={applyPromotion}
                        disabled={promoLoading}
                      >
                        {promoLoading ? "Đang áp dụng..." : "Áp dụng"}
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={removePromotion}
                      >
                        Bỏ mã
                      </button>
                    )}
                  </div>

                  {promoErr && (
                    <div className="text-danger small mt-1">{promoErr}</div>
                  )}

                  {promo && (
                    <div className="checkout-row">
                      <span className="text-success">
                        Bạn được giảm {promo.name ? `(${promo.name})` : ""}
                      </span>
                      <span className="text-success">
                        -{formatPrice(discountAmount)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="card-soft checkout-card">
              <h5 className="mb-3">Tóm tắt đơn hàng</h5>

              <div className="checkout-items">
                {cart.items.map((it) => (
                  <div key={it.variantId} className="checkout-item">
                    <img
                      className="checkout-item-img"
                      src={it.imageUrl || "/fallback-product.png"}
                      alt={it.productName}
                      onError={(e) => (e.target.src = "/fallback-product.png")}
                    />
                    <div className="checkout-item-info">
                      <div className="checkout-item-name">{it.productName}</div>
                      <div className="checkout-item-variant">
                        {it.colorName ? `Màu: ${it.colorName}` : ""}{" "}
                        {it.sizeName ? `• Size: ${it.sizeName}` : ""}
                      </div>
                      <div className="checkout-item-meta">
                        SL: <b>{it.quantity}</b> • {formatPrice(it.unitPrice)}
                      </div>
                    </div>
                    <div className="checkout-item-total">
                      {formatPrice(it.lineTotal)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="checkout-summary">
                <div className="checkout-row">
                  <span>Tạm tính</span>
                  <span>{formatPrice(cart.totalAmount)}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="checkout-row">
                    <span>Giảm giá{promo?.name ? ` (${promo.name})` : ""}</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}

                <div className="checkout-row">
                  <span>Phí vận chuyển</span>
                  <span>
                    {shippingLoading
                      ? "Đang tính..."
                      : formatPrice(shippingFee)}
                  </span>
                </div>

                <div className="checkout-row total">
                  <span>Tổng cộng</span>
                  <span>{formatPrice(grandTotal)}</span>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-main w-100"
                onClick={handleSubmit}
                disabled={submitting}
              >
                {submitting ? "Đang tạo đơn..." : "Xác nhận đặt hàng"}
              </button>

              <Link
                to="/cart"
                className="btn btn-outline-secondary w-100 btn-sm mt-2"
              >
                <i className="bi bi-arrow-left me-1" />
                Quay lại giỏ hàng
              </Link>

              <p className="checkout-note">
                Bằng việc đặt hàng, bạn đồng ý với chính sách mua hàng và đổi
                trả của cửa hàng.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
