import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import orderApi from "../../../../api/orderApi";
import reviewApi from "../../../../api/reviewApi";
import axiosClient from "../../../../api/axiosClient";
import { useAuth } from "../../../../context/AuthContext";
import StarRating from "../../../../components/review/StarRating";

const formatPrice = (v) => Number(v || 0).toLocaleString("vi-VN") + " ₫";
const formatDate = (iso) => (iso ? new Date(iso).toLocaleString("vi-VN") : "-");

const uploadReviewImage = async (file) => {
  const form = new FormData();
  form.append("file", file);

  const res = await axiosClient.post("/uploads/return-evidence", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data.url;
};

const MyOrderDetailPage = () => {
  const { id } = useParams(); // orderId
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // review state theo orderItemId
  const [reviews, setReviews] = useState({});

  /* ================= REVIEW CONDITION ================= */
  const canReview = useMemo(() => {
    if (!data) return false;
    return (
      data.paid === true &&
      (data.status === "COMPLETED" || data.status === "HOAN_THANH")
    );
  }, [data]);

  /* ================= RETURN CONDITION ================= */
  const canReturn = useMemo(() => {
    if (!data) return false;
    if (data.status !== "COMPLETED") return false;
    if (!data.deliveredAt) return false;
    if (data.hasReturnRequest) return false;

    const delivered = new Date(data.deliveredAt).getTime();
    const now = Date.now();
    const days = Math.floor((now - delivered) / (1000 * 60 * 60 * 24));

    return days <= 7;
  }, [data]);

  /* ================= CANCEL CONDITION ================= */
  const canCancel = useMemo(() => {
    if (!data) return false;
    return (
      data.status === "PENDING" ||
      data.status === "CHO_XAC_NHAN" ||
      data.status === "Chờ xác nhận"
    );
  }, [data]);

  /* ================= FETCH ================= */
  const fetchDetail = async () => {
    try {
      setErr("");
      setLoading(true);

      const res = await orderApi.myOrderDetail(id);
      const order = res.data;
      setData(order);

      const init = {};
      (order.items || []).forEach((it) => {
        init[it.orderItemId] = {
          rating: 5,
          comment: "",
          file: null,
          loading: false,
        };
      });
      setReviews(init);
    } catch (e) {
      setErr(e?.response?.data?.message || "Không tải được chi tiết đơn hàng");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    fetchDetail();
    // eslint-disable-next-line
  }, [id, isLoggedIn]);

  /* ================= SUBMIT REVIEW ================= */
  const submitReview = async (item) => {
    const state = reviews[item.orderItemId];
    if (!state) return;

    try {
      setReviews((prev) => ({
        ...prev,
        [item.orderItemId]: { ...state, loading: true },
      }));

      let imageUrl = "";
      if (state.file) {
        imageUrl = await uploadReviewImage(state.file);
      }

      await reviewApi.create({
        orderItemId: item.orderItemId,
        productId: item.productId,
        rating: state.rating,
        comment: state.comment,
        image: imageUrl,
      });

      alert("Đánh giá thành công!");

      setReviews((prev) => ({
        ...prev,
        [item.orderItemId]: {
          rating: 5,
          comment: "",
          file: null,
          loading: false,
        },
      }));
    } catch (e) {
      alert(e?.response?.data?.message || "Không thể gửi đánh giá");
      setReviews((prev) => ({
        ...prev,
        [item.orderItemId]: { ...state, loading: false },
      }));
    }
  };

  /* ================= CANCEL ORDER ================= */
  const cancelOrder = async () => {
    if (!window.confirm("Bạn chắc chắn muốn hủy đơn hàng này không?")) return;

    try {
      await orderApi.cancelMyOrder(data.orderId);
      alert("Hủy đơn hàng thành công!");
      fetchDetail(); // reload lại đơn để cập nhật status = CANCELED
    } catch (e) {
      alert(e?.response?.data?.message || "Không thể hủy đơn hàng");
    }
  };

  /* ================= RENDER ================= */
  if (loading) {
    return (
      <div className="container py-4 text-muted">
        Đang tải chi tiết đơn hàng...
      </div>
    );
  }

  if (err) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">{err}</div>
        <Link to="/my-orders" className="btn btn-outline-secondary btn-sm">
          ← Quay lại
        </Link>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="container py-4">
      {/* ===== HEADER ===== */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h4 className="mb-1">Đơn hàng #{data.orderId}</h4>
          <div className="text-muted small">
            Ngày tạo: {formatDate(data.createdAt)}
          </div>
          {data.deliveredAt && (
            <div className="text-muted small">
              Giao lúc: {formatDate(data.deliveredAt)}
            </div>
          )}
        </div>

        <div className="d-flex gap-2">
          {/* ===== CANCEL ORDER (chỉ hiện khi PENDING) ===== */}
          {canCancel && (
            <button className="btn btn-danger btn-sm" onClick={cancelOrder}>
              Hủy đơn hàng
            </button>
          )}

          {canReturn && (
            <Link
              to={`/my-orders/${data.orderId}/return`}
              className="btn btn-outline-danger btn-sm"
            >
              Yêu cầu đổi / trả
            </Link>
          )}

          {data.hasReturnRequest && (
            <Link to="/my-returns" className="btn btn-outline-primary btn-sm">
              Xem phiếu đổi/trả
            </Link>
          )}

          <Link to="/my-orders" className="btn btn-outline-secondary btn-sm">
            ← Quay lại
          </Link>
        </div>
      </div>

      <div className="row g-3">
        {/* ===== LEFT ===== */}
        <div className="col-lg-7">
          <div className="card p-3">
            <h5 className="mb-3">Sản phẩm</h5>

            {(data.items || []).map((it) => {
              const rv = reviews[it.orderItemId];

              return (
                <div key={it.orderItemId} className="border-bottom pb-3 mb-3">
                  <div className="d-flex gap-3">
                    <img
                      src={it.imageUrl || "/fallback-product.png"}
                      alt={it.productName}
                      style={{
                        width: 80,
                        height: 80,
                        objectFit: "cover",
                        borderRadius: 8,
                      }}
                      onError={(e) =>
                        (e.currentTarget.src = "/fallback-product.png")
                      }
                    />

                    <div className="flex-grow-1">
                      <div className="fw-semibold">{it.productName}</div>
                      <div className="text-muted small">
                        {it.colorName ? `Màu: ${it.colorName}` : ""}{" "}
                        {it.sizeName ? `• Size: ${it.sizeName}` : ""}
                      </div>
                      <div className="text-muted small">
                        SL: <b>{it.quantity}</b> • Đơn giá:{" "}
                        <b>{formatPrice(it.unitPrice)}</b>
                      </div>
                    </div>

                    <div className="fw-semibold">
                      {formatPrice(it.lineTotal)}
                    </div>
                  </div>

                  {/* ===== REVIEW ===== */}
                  {canReview && rv && (
                    <div className="mt-3 p-3 rounded bg-light">
                      <div className="fw-semibold mb-1">Đánh giá sản phẩm</div>

                      <StarRating
                        value={rv.rating}
                        onChange={(v) =>
                          setReviews((prev) => ({
                            ...prev,
                            [it.orderItemId]: { ...rv, rating: v },
                          }))
                        }
                      />

                      <textarea
                        className="form-control mt-2"
                        rows={3}
                        placeholder="Nhận xét của bạn..."
                        value={rv.comment}
                        onChange={(e) =>
                          setReviews((prev) => ({
                            ...prev,
                            [it.orderItemId]: {
                              ...rv,
                              comment: e.target.value,
                            },
                          }))
                        }
                      />

                      <input
                        type="file"
                        accept="image/*"
                        className="form-control mt-2"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (!file) return;
                          if (file.size > 5 * 1024 * 1024) {
                            alert("Ảnh tối đa 5MB");
                            e.target.value = "";
                            return;
                          }
                          setReviews((prev) => ({
                            ...prev,
                            [it.orderItemId]: { ...rv, file },
                          }));
                        }}
                      />

                      <button
                        className="btn btn-dark btn-sm mt-2"
                        disabled={rv.loading}
                        onClick={() => submitReview(it)}
                      >
                        {rv.loading ? "Đang gửi..." : "Gửi đánh giá"}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ===== RIGHT ===== */}
        <div className="col-lg-5">
          <div className="card p-3 mb-3">
            <h5 className="mb-3">Trạng thái đơn</h5>
            <div className="d-flex justify-content-between">
              <span className="text-muted">Trạng thái</span>
              <b>{data.status}</b>
            </div>
            <div className="d-flex justify-content-between">
              <span className="text-muted">Thanh toán</span>
              <b>{data.paid ? "Đã thanh toán" : "Chưa thanh toán"}</b>
            </div>
          </div>

          <div className="card p-3 mb-3">
            <h5 className="mb-3">Người nhận</h5>
            <div>
              <b>{data.receiverName}</b>
            </div>
            <div className="text-muted">{data.receiverPhone}</div>
            {data.receiverEmail && (
              <div className="text-muted">{data.receiverEmail}</div>
            )}
            <div className="mt-2">
              {[data.duong, data.xa, data.huyen, data.tinh]
                .filter(Boolean)
                .join(", ")}
            </div>
          </div>

          <div className="card p-3">
            <h5 className="mb-3">Tổng tiền</h5>
            <div className="d-flex justify-content-between">
              <span className="text-muted">Tạm tính</span>
              <span>{formatPrice(data.totalAmount)}</span>
            </div>
            <div className="d-flex justify-content-between">
              <span className="text-muted">Phí ship</span>
              <span>{formatPrice(data.shippingFee)}</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between">
              <b>Tổng cộng</b>
              <b>{formatPrice(data.grandTotal)}</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyOrderDetailPage;
