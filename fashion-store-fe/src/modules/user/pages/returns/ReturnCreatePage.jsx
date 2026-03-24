import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext";
import orderApi from "../../../../api/orderApi";
import returnApi from "../../../../api/returnApi";
import axiosClient from "../../../../api/axiosClient";

const formatPrice = (v) => Number(v || 0).toLocaleString("vi-VN") + " ₫";
const formatDate = (iso) => (iso ? new Date(iso).toLocaleString("vi-VN") : "—");

const daysBetween = (fromIso) => {
  if (!fromIso) return 999;
  const from = new Date(fromIso).getTime();
  const now = Date.now();
  return Math.floor((now - from) / (1000 * 60 * 60 * 24));
};

/* ================= UPLOAD EVIDENCE IMAGE ================= */
const uploadEvidenceImage = async (file) => {
  const form = new FormData();
  form.append("file", file);

  const res = await axiosClient.post("/uploads/return-evidence", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data.url; // { url: "http://..." }
};

const ReturnCreatePage = () => {
  const { id } = useParams(); // orderId
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const [type, setType] = useState("TRA_HANG"); // TRA_HANG / DOI_HANG
  const [returnFee, setReturnFee] = useState(0);

  const [form, setForm] = useState({});

  /* ================= RETURN CONDITION ================= */
  const canReturn = useMemo(() => {
    if (!order) return false;
    if (order.status !== "COMPLETED") return false;
    if (!order.deliveredAt) return false;
    if (order.hasReturnRequest) return false;
    return daysBetween(order.deliveredAt) <= 7;
  }, [order]);

  /* ================= FETCH ORDER ================= */
  const fetchOrder = async () => {
    try {
      setErr("");
      setLoading(true);
      const res = await orderApi.myOrderDetail(id);
      setOrder(res.data);

      const init = {};
      (res.data.items || []).forEach((it) => {
        init[it.orderItemId] = {
          checked: false,
          quantity: 1,
          reason: "",
          evidenceImageUrl: "",
          uploading: false, // trạng thái upload ảnh
        };
      });
      setForm(init);
    } catch (e) {
      setErr(e?.response?.data?.message || "Không tải được chi tiết đơn hàng.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    fetchOrder();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn, id]);

  /* ================= FORM HANDLERS ================= */
  const toggleItem = (orderItemId) => {
    setForm((prev) => ({
      ...prev,
      [orderItemId]: {
        ...prev[orderItemId],
        checked: !prev[orderItemId]?.checked,
      },
    }));
  };

  const updateItem = (orderItemId, patch) => {
    setForm((prev) => ({
      ...prev,
      [orderItemId]: { ...prev[orderItemId], ...patch },
    }));
  };

  /* ================= UPLOAD IMAGE HANDLER ================= */
  const handleUploadImage = async (orderItemId, file) => {
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("Ảnh tối đa 5MB");
      return;
    }

    try {
      updateItem(orderItemId, { uploading: true });

      const url = await uploadEvidenceImage(file);

      updateItem(orderItemId, {
        evidenceImageUrl: url,
        uploading: false,
      });
    } catch (e) {
      alert("Upload ảnh thất bại");
      updateItem(orderItemId, { uploading: false });
    }
  };

  /* ================= SELECTED ITEMS ================= */
  const selectedItems = useMemo(() => {
    if (!order) return [];
    return (order.items || [])
      .filter((it) => form[it.orderItemId]?.checked)
      .map((it) => ({
        orderItemId: it.orderItemId,
        maxQty: it.quantity,
        quantity: Number(form[it.orderItemId]?.quantity || 1),
        reason: form[it.orderItemId]?.reason || "",
        evidenceImageUrl: form[it.orderItemId]?.evidenceImageUrl || "",
        view: it,
      }));
  }, [order, form]);

  /* ================= SUBMIT ================= */
  const handleSubmit = async () => {
    if (!canReturn) {
      setErr("Đơn này không đủ điều kiện đổi/trả.");
      return;
    }
    if (!selectedItems.length) {
      setErr("Bạn phải chọn ít nhất 1 sản phẩm để đổi/trả.");
      return;
    }

    for (const it of selectedItems) {
      if (!it.quantity || it.quantity <= 0) {
        setErr("Số lượng đổi/trả không hợp lệ.");
        return;
      }
      if (it.quantity > it.maxQty) {
        setErr(
          `Số lượng đổi/trả vượt quá số lượng mua (orderItemId=${it.orderItemId}).`,
        );
        return;
      }
    }

    const payload = {
      orderId: Number(order.orderId),
      type,
      returnFee: Number(returnFee || 0),
      items: selectedItems.map((x) => ({
        orderItemId: x.orderItemId,
        quantity: x.quantity,
        reason: x.reason,
        evidenceImageUrl: x.evidenceImageUrl,
      })),
    };

    try {
      setBusy(true);
      setErr("");
      const res = await returnApi.createReturn(payload);
      navigate(`/my-returns/${res.data.id}`);
    } catch (e) {
      setErr(e?.response?.data?.message || "Tạo phiếu đổi/trả thất bại.");
    } finally {
      setBusy(false);
    }
  };

  /* ================= RENDER ================= */
  if (loading) {
    return <div className="container py-3 text-muted">Đang tải...</div>;
  }

  if (!order) {
    return (
      <div className="container py-3">
        <div className="alert alert-danger">{err || "Không có dữ liệu."}</div>
        <Link to="/my-orders" className="btn btn-outline-secondary btn-sm">
          Quay lại
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "20px 0" }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h3 className="mb-1">Yêu cầu đổi/trả - Đơn #{order.orderId}</h3>
          <div className="text-muted small">
            Trạng thái: <b>{order.status}</b> • Giao lúc:{" "}
            <b>{formatDate(order.deliveredAt)}</b> • Hạn:{" "}
            <b>{Math.max(0, 7 - daysBetween(order.deliveredAt))} ngày</b>
          </div>
        </div>
        <Link
          to={`/my-orders/${order.orderId}`}
          className="btn btn-outline-secondary btn-sm"
        >
          Quay lại
        </Link>
      </div>

      {!canReturn && (
        <div className="alert alert-warning">
          Đơn này không đủ điều kiện đổi/trả (chỉ áp dụng cho đơn{" "}
          <b>COMPLETED</b> trong vòng <b>7 ngày</b> từ lúc giao và chưa có yêu
          cầu đổi/trả).
        </div>
      )}
      {err && <div className="alert alert-danger">{err}</div>}

      <div className="row g-3">
        {/* ===== LEFT ===== */}
        <div className="col-lg-7">
          <div className="card p-3">
            <h5 className="mb-3">Chọn sản phẩm</h5>

            {(order.items || []).map((it) => {
              const st = form[it.orderItemId] || {};
              return (
                <div key={it.orderItemId} className="border-bottom py-3">
                  <div className="d-flex gap-3 align-items-start">
                    <input
                      type="checkbox"
                      className="form-check-input mt-1"
                      checked={!!st.checked}
                      onChange={() => toggleItem(it.orderItemId)}
                      disabled={!canReturn}
                    />

                    <img
                      src={it.imageUrl || "/fallback-product.png"}
                      alt={it.productName}
                      style={{
                        width: 72,
                        height: 72,
                        objectFit: "cover",
                        borderRadius: 10,
                      }}
                      onError={(e) =>
                        (e.currentTarget.src = "/fallback-product.png")
                      }
                    />

                    <div className="flex-grow-1">
                      <div className="fw-semibold">{it.productName}</div>
                      <div className="text-muted small">
                        {it.colorName ? `Màu: ${it.colorName}` : ""}
                        {it.sizeName ? ` • Size: ${it.sizeName}` : ""}
                      </div>
                      <div className="text-muted small">
                        Đã mua: <b>{it.quantity}</b> • Đơn giá:{" "}
                        <b>{formatPrice(it.unitPrice)}</b>
                      </div>

                      {st.checked && (
                        <div className="mt-2">
                          <div className="row g-2">
                            <div className="col-md-4">
                              <label className="form-label small mb-1">
                                Số lượng đổi/trả
                              </label>
                              <input
                                type="number"
                                className="form-control"
                                min={1}
                                max={it.quantity}
                                value={st.quantity || 1}
                                onChange={(e) =>
                                  updateItem(it.orderItemId, {
                                    quantity: Number(e.target.value),
                                  })
                                }
                              />
                            </div>
                            <div className="col-md-8">
                              <label className="form-label small mb-1">
                                Lý do
                              </label>
                              <input
                                className="form-control"
                                placeholder="VD: sai size, lỗi đường may..."
                                value={st.reason || ""}
                                onChange={(e) =>
                                  updateItem(it.orderItemId, {
                                    reason: e.target.value,
                                  })
                                }
                              />
                            </div>
                          </div>

                          {/* ===== UPLOAD IMAGE ===== */}
                          <div className="mt-2">
                            <label className="form-label small mb-1">
                              Ảnh minh chứng
                            </label>

                            <input
                              type="file"
                              accept="image/*"
                              className="form-control"
                              disabled={st.uploading}
                              onChange={(e) =>
                                handleUploadImage(
                                  it.orderItemId,
                                  e.target.files[0],
                                )
                              }
                            />

                            {st.uploading && (
                              <div className="small text-muted mt-1">
                                Đang upload ảnh...
                              </div>
                            )}

                            {st.evidenceImageUrl && (
                              <div className="mt-2">
                                <img
                                  src={st.evidenceImageUrl}
                                  alt="evidence"
                                  style={{
                                    width: 100,
                                    height: 100,
                                    objectFit: "cover",
                                    borderRadius: 6,
                                    border: "1px solid #ddd",
                                  }}
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="fw-semibold">
                      {formatPrice(it.lineTotal)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ===== RIGHT ===== */}
        <div className="col-lg-5">
          <div className="card p-3 mb-3">
            <h5 className="mb-3">Thông tin yêu cầu</h5>

            <label className="form-label small mb-1">Loại</label>
            <select
              className="form-select mb-2"
              value={type}
              onChange={(e) => setType(e.target.value)}
              disabled={!canReturn}
            >
              <option value="TRA_HANG">Trả hàng</option>
              <option value="DOI_HANG">Đổi hàng</option>
            </select>

            <button
              className="btn btn-main w-100 mt-3"
              disabled={!canReturn || busy}
              onClick={handleSubmit}
            >
              {busy ? "Đang gửi..." : "Gửi yêu cầu đổi/trả"}
            </button>
          </div>

          <div className="card p-3">
            <h5 className="mb-3">Tổng tiền</h5>
            <div className="d-flex justify-content-between">
              <span className="text-muted">Tạm tính</span>
              <span>{formatPrice(order.totalAmount)}</span>
            </div>
            <div className="d-flex justify-content-between">
              <span className="text-muted">Phí ship</span>
              <span>{formatPrice(order.shippingFee)}</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between">
              <b>Tổng cộng</b>
              <b>{formatPrice(order.grandTotal)}</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReturnCreatePage;
