import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AdminToolbar from "../components/AdminToolbar";
import adminPromotionApi from "../../../api/admin/adminPromotionApi";
import PromotionStatusBadge from "../components/PromotionStatusBadge";
import AssignProductsModal from "../components/AssignProductsModal";

const formatDateTime = (s) => {
  if (!s) return "-";
  return String(s).replace("T", " ");
};

const AdminPromotionListPage = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [q, setQ] = useState("");

  // modal assign
  const [assignOpen, setAssignOpen] = useState(false);
  const [assignPromotion, setAssignPromotion] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setErr("");
      const res = await adminPromotionApi.getAll();
      setRows(res.data || []);
    } catch (e) {
      setErr(
        e?.response?.data?.message || "Không tải được danh sách khuyến mãi"
      );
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
    return rows.filter((x) => (x.name || "").toLowerCase().includes(s));
  }, [rows, q]);

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa khuyến mãi này?")) return;
    try {
      await adminPromotionApi.remove(id);
      await fetchData();
    } catch (e) {
      alert(e?.response?.data?.message || "Xóa thất bại");
    }
  };

  const openAssign = (promotion) => {
    setAssignPromotion(promotion);
    setAssignOpen(true);
  };

  return (
    <div className="admin-page">
      <AdminToolbar
        title="Khuyến mãi"
        searchValue={q}
        onSearchChange={setQ}
        right={
          <button
            className="btn btn-dark"
            onClick={() => navigate("/admin/promotions/new")}
          >
            <i className="bi bi-plus-lg me-2"></i>Thêm khuyến mãi
          </button>
        }
      />

      {loading && <div className="p-3">Đang tải...</div>}
      {err && <div className="alert alert-danger">{err}</div>}

      {!loading && !err && (
        <div className="card">
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th style={{ width: 70 }}>#</th>
                  <th>Tên</th>
                  <th>Giảm</th>
                  <th>Loại</th>
                  <th>Thời gian</th>
                  <th>Trạng thái</th>
                  <th style={{ width: 260 }} className="text-end">
                    Thao tác
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((x) => (
                  <tr key={x.id}>
                    <td>{x.id}</td>
                    <td>
                      <div className="fw-semibold">{x.name}</div>
                      <div className="text-muted small">
                        {x.description || ""}
                      </div>
                    </td>
                    <td>
                      {x.discountType === "AMOUNT"
                        ? `${Number(x.discountValue || 0).toLocaleString(
                            "vi-VN"
                          )} ₫`
                        : `${x.discountValue}%`}
                    </td>
                    <td>{x.promotionType || "-"}</td>
                    <td>
                      <div className="small">
                        <div>BĐ: {formatDateTime(x.startAt)}</div>
                        <div>KT: {formatDateTime(x.endAt)}</div>
                      </div>
                    </td>
                    <td>
                      <PromotionStatusBadge status={x.status} />
                    </td>
                    <td className="text-end">
                      {String(x.promotionType || "").toUpperCase() ===
                        "PRODUCT" && (
                        <button
                          className="btn btn-sm btn-outline-primary me-2"
                          onClick={() => openAssign(x)}
                        >
                          Gán SP
                        </button>
                      )}

                      <Link
                        className="btn btn-sm btn-outline-dark me-2"
                        to={`/admin/promotions/${x.id}/edit`}
                      >
                        Sửa
                      </Link>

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
                      Không có khuyến mãi nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <AssignProductsModal
        open={assignOpen}
        onClose={() => setAssignOpen(false)}
        promotionId={assignPromotion?.id}
        promotionName={assignPromotion?.name}
        initialSelectedIds={[]} // nếu BE có endpoint lấy list đã gán, mình sẽ nối thêm
        onAssigned={() => {
          // nếu bạn muốn refresh list
          // fetchData();
        }}
      />
    </div>
  );
};

export default AdminPromotionListPage;
