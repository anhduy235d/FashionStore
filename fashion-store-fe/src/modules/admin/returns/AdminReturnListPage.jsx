import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import adminReturnApi from "../../../api/admin/adminReturnApi";
import ReturnStatusBadge from "../components/ReturnStatusBadge";

const formatDate = (iso) => (iso ? new Date(iso).toLocaleString("vi-VN") : "-");
const formatMoney = (v) => Number(v || 0).toLocaleString("vi-VN") + "₫";

const AdminReturnListPage = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // filters
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("ALL");

  const fetchList = async () => {
    try {
      setErr("");
      setLoading(true);
      const res = await adminReturnApi.list();
      setList(res.data || []);
    } catch (e) {
      console.error("admin returns list error:", e?.response || e);
      const code = e?.response?.status;
      if (code === 401)
        setErr("Bạn chưa đăng nhập (ADMIN) hoặc token hết hạn.");
      else if (code === 403)
        setErr("Bạn không có quyền ADMIN để truy cập API này.");
      else
        setErr(
          e?.response?.data?.message ||
            "Không tải được danh sách phiếu đổi trả.",
        );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  const filtered = useMemo(() => {
    const keyword = q.trim().toLowerCase();
    return (list || [])
      .filter((x) => {
        if (status === "ALL") return true;
        return (x.status || "").toUpperCase() === status;
      })
      .filter((x) => {
        if (!keyword) return true;
        const s = `${x.id} ${x.orderId} ${x.type} ${x.status}`.toLowerCase();
        return s.includes(keyword);
      });
  }, [list, q, status]);

  return (
    <div className="container" style={{ padding: "20px 0" }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h3 className="mb-1">Quản lý phiếu đổi/trả</h3>
        </div>
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={fetchList}
          disabled={loading}
        >
          {loading ? "Đang tải..." : "Tải lại"}
        </button>
      </div>

      {err && <div className="alert alert-danger">{err}</div>}

      <div className="card p-3 mb-3">
        <div className="row g-2 align-items-end">
          <div className="col-md-6">
            <label className="form-label small mb-1">Tìm kiếm</label>
            <input
              className="form-control"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="VD: 12 hoặc CHO_XAC_NHAN..."
            />
          </div>
          <div className="col-md-3">
            <label className="form-label small mb-1">Trạng thái</label>
            <select
              className="form-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="ALL">Tất cả</option>
              <option value="CHO_XAC_NHAN">Chờ xác nhận</option>
              <option value="DA_DUYET">Đã duyệt</option>
              <option value="TU_CHOI">Từ chối</option>
              <option value="DA_HUY">Đã hủy</option>
              <option value="DANG_XU_LY">Đang xử lý</option>
              <option value="HOAN_TAT">Hoàn tất</option>
            </select>
          </div>
          <div className="col-md-3 text-md-end">
            <div className="text-muted small">
              Tổng: <b>{filtered.length}</b> phiếu
            </div>
          </div>
        </div>
      </div>

      <div className="card p-3">
        {loading ? (
          <div className="text-muted">Đang tải danh sách...</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
                <tr>
                  <th style={{ width: 80 }}>Mã phiếu</th>
                  <th style={{ width: 90 }}>Order</th>
                  <th style={{ width: 140 }}>Loại</th>
                  <th style={{ width: 170 }}>Trạng thái</th>
                  <th style={{ width: 140 }}>Phí đổi/trả</th>
                  <th style={{ width: 220 }}>Tạo lúc</th>
                  <th style={{ width: 120 }}></th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-muted">
                      Không có dữ liệu.
                    </td>
                  </tr>
                ) : (
                  filtered.map((r) => (
                    <tr key={r.id}>
                      <td className="fw-semibold">{r.id}</td>
                      <td className="text-muted">#{r.orderId}</td>
                      <td>{r.type || "-"}</td>
                      <td>
                        <ReturnStatusBadge status={r.status} />
                      </td>
                      <td>{formatMoney(r.returnFee)}</td>
                      <td className="text-muted">{formatDate(r.createdAt)}</td>
                      <td className="text-end">
                        <Link
                          className="btn btn-dark btn-sm"
                          to={`/admin/returns/${r.id}`}
                        >
                          Chi tiết
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminReturnListPage;
