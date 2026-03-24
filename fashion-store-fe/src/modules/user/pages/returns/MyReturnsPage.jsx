import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext";
import returnApi from "../../../../api/returnApi";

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

const MyReturnsPage = () => {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const fetchData = async () => {
    try {
      setErr("");
      setLoading(true);
      const res = await returnApi.myReturns();
      setRows(res.data || []);
    } catch (e) {
      const code = e?.response?.status;
      if (code === 401) setErr("Bạn chưa đăng nhập hoặc token hết hạn.");
      else
        setErr(
          e?.response?.data?.message || "Không tải được danh sách đổi/trả."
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
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn]);

  return (
    <div className="container" style={{ padding: "20px 0" }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="mb-0">Phiếu đổi/trả của tôi</h3>
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={fetchData}
        >
          Refresh
        </button>
      </div>

      {err && <div className="alert alert-danger">{err}</div>}

      {loading ? (
        <div className="text-muted">Đang tải...</div>
      ) : !rows.length ? (
        <div className="card p-4 text-center">
          <div className="mb-2 fw-semibold">Bạn chưa có phiếu đổi/trả nào</div>
          <Link to="/my-orders" className="btn btn-main">
            Xem đơn hàng
          </Link>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th style={{ width: 120 }}>Mã phiếu</th>
                <th style={{ width: 120 }}>Mã đơn</th>
                <th style={{ width: 160 }}>Loại</th>
                <th style={{ width: 160 }}>Trạng thái</th>
                <th style={{ width: 200 }}>Ngày tạo</th>
                <th style={{ width: 120 }} className="text-end">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>#{r.id}</td>
                  <td>#{r.orderId}</td>
                  <td>{r.type}</td>
                  <td>
                    <span className={badgeClass(r.status)}>{r.status}</span>
                  </td>
                  <td>{formatDate(r.createdAt)}</td>
                  <td className="text-end">
                    <Link
                      className="btn btn-outline-dark btn-sm"
                      to={`/my-returns/${r.id}`}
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

export default MyReturnsPage;
