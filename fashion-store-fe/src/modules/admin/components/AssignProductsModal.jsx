import React, { useEffect, useMemo, useState } from "react";
import productApi from "../../../api/productApi";
import adminPromotionApi from "../../../api/admin/adminPromotionApi";

const AssignProductsModal = ({
  open,
  onClose,
  promotionId,
  promotionName,
  initialSelectedIds = [], // optional: nếu bạn có list sản phẩm đã gán
  onAssigned, // callback sau khi gán xong
}) => {
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState(() => new Set(initialSelectedIds));
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  // reset selected khi mở modal
  useEffect(() => {
    if (open) setSelected(new Set(initialSelectedIds));
  }, [open, initialSelectedIds]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setErr("");
      // dùng search keyword
      const res = await productApi.search(q);
      setRows(res.data || []);
    } catch (e) {
      setErr(e?.response?.data?.message || "Không tải được danh sách sản phẩm");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!open) return;
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const toggle = (id) => {
    setSelected((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  };

  const isAllChecked = useMemo(() => {
    if (!rows.length) return false;
    return rows.every((p) => selected.has(p.id));
  }, [rows, selected]);

  const toggleAll = () => {
    setSelected((prev) => {
      const n = new Set(prev);
      if (isAllChecked) {
        rows.forEach((p) => n.delete(p.id));
      } else {
        rows.forEach((p) => n.add(p.id));
      }
      return n;
    });
  };

  const handleAssign = async () => {
    try {
      setSaving(true);
      setErr("");
      const productIds = Array.from(selected);

      await adminPromotionApi.assignProducts(promotionId, { productIds });

      if (onAssigned) onAssigned(productIds);
      onClose();
    } catch (e) {
      setErr(e?.response?.data?.message || "Gán sản phẩm thất bại");
    } finally {
      setSaving(false);
    }
  };

  if (!open) return null;

  return (
    <>
      <div
        className="modal fade show"
        style={{ display: "block" }}
        tabIndex="-1"
      >
        <div className="modal-dialog modal-lg modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header">
              <div>
                <h5 className="modal-title mb-0">
                  Gán sản phẩm vào khuyến mãi
                </h5>
                <div className="text-muted small">
                  Promotion #{promotionId}: {promotionName || ""}
                </div>
              </div>
              <button type="button" className="btn-close" onClick={onClose} />
            </div>

            <div className="modal-body">
              {err && <div className="alert alert-danger py-2">{err}</div>}

              <div className="d-flex gap-2 mb-3">
                <input
                  className="form-control"
                  placeholder="Tìm theo tên sản phẩm..."
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      fetchProducts();
                    }
                  }}
                />
                <button
                  className="btn btn-outline-dark"
                  onClick={fetchProducts}
                  disabled={loading}
                >
                  {loading ? "Đang tìm..." : "Tìm"}
                </button>
              </div>

              <div className="table-responsive">
                <table className="table align-middle">
                  <thead className="table-light">
                    <tr>
                      <th style={{ width: 50 }}>
                        <input
                          type="checkbox"
                          checked={isAllChecked}
                          onChange={toggleAll}
                        />
                      </th>
                      <th style={{ width: 90 }}>ID</th>
                      <th>Tên sản phẩm</th>
                      <th style={{ width: 150 }}>Giá</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <input
                            type="checkbox"
                            checked={selected.has(p.id)}
                            onChange={() => toggle(p.id)}
                          />
                        </td>
                        <td>{p.id}</td>
                        <td>
                          <div className="fw-semibold">
                            {p.tenSanPham || p.name || "-"}
                          </div>
                          <div className="text-muted small">
                            {p.danhMucTen || p.categoryName || ""}
                          </div>
                        </td>
                        <td>
                          {p.gia ?? p.price
                            ? `${Number(p.gia ?? p.price).toLocaleString(
                                "vi-VN"
                              )} ₫`
                            : "-"}
                        </td>
                      </tr>
                    ))}

                    {!loading && rows.length === 0 && (
                      <tr>
                        <td colSpan={4} className="text-center text-muted py-4">
                          Không có sản phẩm
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="text-muted small">
                Đã chọn: <b>{selected.size}</b> sản phẩm
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-outline-secondary"
                onClick={onClose}
                disabled={saving}
              >
                Hủy
              </button>
              <button
                className="btn btn-dark"
                onClick={handleAssign}
                disabled={saving}
              >
                {saving ? "Đang lưu..." : "Lưu gán sản phẩm"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* backdrop */}
      <div className="modal-backdrop fade show" onClick={onClose}></div>
    </>
  );
};

export default AssignProductsModal;
