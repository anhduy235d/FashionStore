import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import adminOrderApi from "../../../api/admin/adminOrderApi";
import AdminToolbar from "../components/AdminToolbar";
import AdminCard from "../components/AdminCard";
import Pagination from "../components/Pagination";

const ORDER_STATUSES = [
  { value: "ALL", label: "Tất cả trạng thái" },
  { value: "CHO_XAC_NHAN", label: "Chờ xác nhận" },
  { value: "DA_XAC_NHAN", label: "Đã xác nhận" },
  { value: "DANG_GIAO", label: "Đang giao" },
  { value: "HOAN_THANH", label: "Hoàn thành" },
  { value: "DA_HUY", label: "Đã hủy" },
];

const AdminOrderPage = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  const [page, setPage] = useState(1);
  const pageSize = 10;

  const [err, setErr] = useState("");

  const fetchData = async () => {
    setErr("");
    setLoading(true);
    try {
      const res = await adminOrderApi.getAll();
      setRows(res.data || []);
    } catch (e) {
      setErr(e.response?.data?.message || "Không tải được đơn hàng");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (rows || []).filter((x) => {
      const st = String(x.status || "");
      const receiver = String(x.receiverName || "").toLowerCase();
      const phone = String(x.receiverPhone || ""); // ✅ phone là string
      const id = String(x.id || "");

      const okSearch =
        !q || id.includes(q) || receiver.includes(q) || phone.includes(q);

      const okStatus = status === "ALL" || st === status;
      return okSearch && okStatus;
    });
  }, [rows, search, status]);

  const total = filtered.length;
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);
  useEffect(() => setPage(1), [search, status]);

  const statusLabel = (v) =>
    ORDER_STATUSES.find((s) => s.value === v)?.label || v;

  return (
    <div>
      <AdminToolbar
        title="Đơn hàng"
        onSearch={(v) => setSearch(v)}
        right={
          <>
            <select
              className="form-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              {ORDER_STATUSES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>

            <button className="btn btn-outline-secondary" onClick={fetchData}>
              {loading ? "Đang tải..." : "Refresh"}
            </button>
          </>
        }
      />

      {err && <div className="alert alert-danger">{err}</div>}

      <AdminCard title="Danh sách">
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th style={{ width: 90 }}>Mã</th>
                <th>Người nhận</th>
                <th style={{ width: 160 }}>SĐT</th>
                <th style={{ width: 160 }}>Tổng</th>
                <th style={{ width: 160 }}>Trạng thái</th>
                <th style={{ width: 90 }}>Paid</th>
                <th style={{ width: 180 }}>Ngày tạo</th>
                <th style={{ width: 120 }} className="text-end">
                  Chi tiết
                </th>
              </tr>
            </thead>
            <tbody>
              {paged.map((o) => (
                <tr key={o.id}>
                  <td className="fw-semibold">#{o.id}</td>
                  <td>{o.receiverName || "-"}</td>
                  <td>{o.receiverPhone || "-"}</td>
                  <td>{Number(o.grandTotal || 0).toLocaleString("vi-VN")} đ</td>
                  <td>
                    <span className="badge text-bg-light">
                      {statusLabel(o.status)}
                    </span>
                  </td>
                  <td>
                    {o.paid ? (
                      <span className="badge text-bg-success">YES</span>
                    ) : (
                      <span className="badge text-bg-secondary">NO</span>
                    )}
                  </td>
                  <td className="text-muted">{o.createdAt || "-"}</td>
                  <td className="text-end">
                    <Link
                      className="btn btn-outline-dark btn-sm"
                      to={`/admin/orders/${o.id}`}
                    >
                      Xem
                    </Link>
                  </td>
                </tr>
              ))}

              {!paged.length && (
                <tr>
                  <td colSpan={8} className="text-center text-muted py-4">
                    Không có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination
          page={page}
          pageSize={pageSize}
          total={total}
          onChange={setPage}
        />
      </AdminCard>
    </div>
  );
};

export default AdminOrderPage;
