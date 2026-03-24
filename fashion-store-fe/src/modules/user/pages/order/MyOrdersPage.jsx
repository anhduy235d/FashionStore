import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import orderApi from "../../../../api/orderApi";
import { useAuth } from "../../../../context/AuthContext";

const badgeClass = (status) => {
  switch (status) {
    case "CHO_XAC_NHAN":
      return "badge text-bg-warning";
    case "DA_XAC_NHAN":
      return "badge text-bg-primary";
    case "DANG_GIAO":
      return "badge text-bg-info";
    case "HOAN_THANH":
      return "badge text-bg-success";
    case "DA_HUY":
      return "badge text-bg-secondary";
    default:
      return "badge text-bg-dark";
  }
};

const formatPrice = (v) => Number(v || 0).toLocaleString("vi-VN") + "₫";
const formatDate = (iso) => (iso ? new Date(iso).toLocaleString("vi-VN") : "");

const MyOrdersPage = () => {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const fetchOrders = async () => {
    try {
      setErr("");
      setLoading(true);
      const res = await orderApi.myOrders();
      setRows(res.data || []);
    } catch (e) {
      const code = e?.response?.status;
      // Debug rõ nguyên nhân
      if (code === 401) {
        setErr(
          "Bạn chưa đăng nhập hoặc token hết hạn. Vui lòng đăng nhập lại."
        );
      } else if (code === 403) {
        setErr(
          "Bạn không có quyền truy cập (403). Kiểm tra role/security config."
        );
      } else {
        setErr(
          e?.response?.data?.message || "Không tải được danh sách đơn hàng."
        );
      }
      console.error("myOrders error:", e?.response || e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn]);

  return (
    <div className="container" style={{ padding: "20px 0" }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="mb-0">Đơn hàng của tôi</h3>
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={fetchOrders}
        >
          Refresh
        </button>
      </div>

      {err && <div className="alert alert-danger">{err}</div>}

      {loading ? (
        <div className="text-muted">Đang tải đơn hàng...</div>
      ) : !rows.length ? (
        <div className="card p-4 text-center">
          <div className="mb-2 fw-semibold">Bạn chưa có đơn hàng nào</div>
          <Link to="/shop" className="btn btn-main">
            Đi mua sắm
          </Link>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th style={{ width: 110 }}>Mã đơn</th>
                <th style={{ width: 170 }}>Ngày đặt</th>
                <th style={{ width: 160 }}>Người nhận</th>
                <th style={{ width: 160 }}>SĐT</th>
                <th style={{ width: 140 }}>Tổng tiền</th>
                <th style={{ width: 140 }}>Trạng thái</th>
                <th style={{ width: 140 }} className="text-end">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((o) => (
                <tr key={o.orderId}>
                  <td>#{o.orderId}</td>
                  <td>{formatDate(o.createdAt)}</td>
                  <td>{o.receiverName || "-"}</td>
                  <td>{o.receiverPhone || "-"}</td>
                  <td className="fw-semibold">{formatPrice(o.grandTotal)}</td>
                  <td>
                    <span className={badgeClass(o.status)}>{o.status}</span>
                  </td>
                  <td className="text-end">
                    <Link
                      className="btn btn-outline-dark btn-sm"
                      to={`/my-orders/${o.orderId}`}
                    >
                      Xem
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyOrdersPage;
