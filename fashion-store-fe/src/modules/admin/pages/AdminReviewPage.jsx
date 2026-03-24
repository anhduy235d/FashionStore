import React, { useEffect, useMemo, useState } from "react";
import AdminToolbar from "../components/AdminToolbar";
import adminReviewApi from "../../../api/admin/adminReviewApi";

const formatDateTime = (s) => {
  if (!s) return "-";
  return String(s).replace("T", " ");
};

const AdminReviewPage = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [q, setQ] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      setErr("");
      const res = await adminReviewApi.getAll();
      setRows(res.data || []);
    } catch (e) {
      setErr(e?.response?.data?.message || "Không tải được danh sách đánh giá");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return rows;
    return rows.filter(
      (x) =>
        (x.customerName || "").toLowerCase().includes(s) ||
        (x.comment || "").toLowerCase().includes(s)
    );
  }, [rows, q]);

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa đánh giá này?")) return;
    try {
      await adminReviewApi.delete(id);
      await fetchData();
    } catch (e) {
      alert(e?.response?.data?.message || "Xóa đánh giá thất bại");
    }
  };

  return (
    <div className="admin-page">
      <AdminToolbar title="Đánh giá" searchValue={q} onSearchChange={setQ} />

      {loading && <div className="p-3">Đang tải...</div>}
      {err && <div className="alert alert-danger">{err}</div>}

      {!loading && !err && (
        <div className="card">
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th style={{ width: 70 }}>#</th>
                  <th>Khách hàng</th>
                  <th>Sao</th>
                  <th>Nội dung</th>
                  <th>Ảnh</th>
                  <th>Ngày tạo</th>
                  <th style={{ width: 120 }} className="text-end">
                    Thao tác
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((x) => (
                  <tr key={x.id}>
                    <td>{x.id}</td>
                    <td>{x.customerName || "-"}</td>
                    <td>
                      <span className="text-warning fw-semibold">
                        {x.rating} ★
                      </span>
                    </td>
                    <td style={{ maxWidth: 300 }}>
                      <div className="text-truncate">{x.comment || "-"}</div>
                    </td>
                    <td>
                      {x.image ? (
                        <img
                          src={x.image.startsWith("http") ? x.image : x.image}
                          alt="review"
                          style={{
                            width: 48,
                            height: 48,
                            objectFit: "cover",
                            borderRadius: 6,
                            border: "1px solid #eee",
                          }}
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        "-"
                      )}
                    </td>
                    <td className="small">{formatDateTime(x.createdAt)}</td>
                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(x.id)}
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))}

                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center text-muted py-4">
                      Không có đánh giá nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminReviewPage;
