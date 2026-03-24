import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext";
import returnApi from "../../../../api/returnApi";

/* ================= CONFIG ================= */
const API_HOST = "http://localhost:8080";

const buildImageUrl = (url) => {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  if (url.startsWith("/uploads/")) return API_HOST + url;
  if (url.startsWith("/returns/")) return API_HOST + "/uploads" + url;
  return API_HOST + "/uploads/" + url.replace(/^\/+/, "");
};

const badgeClass = (status) => {
  switch (status) {
    case "CHO_XAC_NHAN":
      return "badge text-bg-warning";
    case "DA_DUYET":
      return "badge text-bg-primary";
    case "TU_CHOI":
      return "badge text-bg-danger";
    case "DA_HUY":
      return "badge text-bg-secondary";
    case "DA_HOAN_TIEN":
      return "badge text-bg-success";
    default:
      return "badge text-bg-dark";
  }
};

const formatDate = (iso) => (iso ? new Date(iso).toLocaleString("vi-VN") : "");

/* ================= COMPONENT ================= */
const MyReturnDetailPage = () => {
  const { id } = useParams();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const canCancel = useMemo(
    () => data?.status === "CHO_XAC_NHAN",
    [data?.status],
  );

  const fetchDetail = async () => {
    try {
      setErr("");
      setLoading(true);
      const res = await returnApi.myReturnDetail(id);
      setData(res.data);
    } catch (e) {
      setErr(
        e?.response?.data?.message || "Không tải được chi tiết phiếu đổi/trả.",
      );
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn, id]);

  const handleCancel = async () => {
    if (!canCancel) return;
    if (!window.confirm("Bạn chắc chắn muốn hủy phiếu đổi/trả này?")) return;
    try {
      setBusy(true);
      await returnApi.cancelMyReturn(id);
      await fetchDetail();
    } catch (e) {
      setErr(e?.response?.data?.message || "Hủy phiếu thất bại.");
    } finally {
      setBusy(false);
    }
  };

  if (loading)
    return <div className="container py-3 text-muted">Đang tải...</div>;

  if (err) {
    return (
      <div className="container py-3">
        <div className="alert alert-danger">{err}</div>
        <Link to="/my-returns" className="btn btn-outline-secondary btn-sm">
          Quay lại
        </Link>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="container" style={{ padding: "20px 0" }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h3 className="mb-1">Phiếu đổi/trả #{data.id}</h3>
          <div className="text-muted small">
            Đơn #{data.orderId} • Loại: <b>{data.type}</b> •{" "}
            <span className={badgeClass(data.status)}>{data.status}</span> • Tạo
            lúc: {formatDate(data.createdAt)}
          </div>
        </div>
        <div className="d-flex gap-2">
          <Link to="/my-returns" className="btn btn-outline-secondary btn-sm">
            Quay lại
          </Link>
          {canCancel && (
            <button
              className="btn btn-danger btn-sm"
              disabled={busy}
              onClick={handleCancel}
            >
              {busy ? "Đang hủy..." : "Hủy phiếu"}
            </button>
          )}
        </div>
      </div>

      <div className="card p-3">
        <h5 className="mb-3">Sản phẩm yêu cầu đổi/trả</h5>
        {(data.items || []).map((it) => {
          const imageUrl = buildImageUrl(it.evidenceImageUrl);
          return (
            <div key={it.id} className="border-bottom py-3">
              <div className="fw-semibold">{it.productName}</div>
              <div className="text-muted small">
                {it.colorName ? `Màu: ${it.colorName}` : ""}{" "}
                {it.sizeName ? `• Size: ${it.sizeName}` : ""}
              </div>
              <div className="text-muted small">
                SL đổi/trả: <b>{it.quantity}</b> • Lý do:{" "}
                <b>{it.reason || "—"}</b>
              </div>

              {imageUrl && (
                <div className="mt-2">
                  <img
                    src={imageUrl}
                    alt="evidence"
                    style={{
                      width: 120,
                      height: 120,
                      objectFit: "cover",
                      borderRadius: 6,
                      border: "1px solid #ddd",
                      cursor: "pointer",
                    }}
                    onClick={() => window.open(imageUrl, "_blank")}
                  />
                  <div className="mt-1">
                    <a href={imageUrl} target="_blank" rel="noreferrer">
                      Xem ảnh lớn
                    </a>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyReturnDetailPage;
