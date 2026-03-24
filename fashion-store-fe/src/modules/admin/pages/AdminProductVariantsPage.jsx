import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import adminVariantApi from "../../../api/admin/adminVariantApi";
import AdminToolbar from "../components/AdminToolbar";
import AdminCard from "../components/AdminCard";

const fmt = (n) => (n == null ? "" : Number(n).toLocaleString("vi-VN"));

const AdminProductVariantsPage = () => {
  const { id } = useParams(); // productId
  const productId = useMemo(() => Number(id), [id]);

  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [variants, setVariants] = useState([]);

  const [q, setQ] = useState("");

  // modal edit
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ stock: "", extraPrice: "", imageUrl: "" });
  const [saving, setSaving] = useState(false);

  const fetchVariants = async () => {
    try {
      setLoading(true);
      setErr("");
      const res = await adminVariantApi.listByProduct(productId);
      setVariants(res.data || []);
    } catch (e) {
      console.error(e);
      setErr(
        e?.response?.data?.message || "Không tải được danh sách variants."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!Number.isFinite(productId)) return;
    fetchVariants();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  const filtered = useMemo(() => {
    const kw = q.trim().toLowerCase();
    if (!kw) return variants;
    return variants.filter((v) => {
      const text = `${v.productName || ""} ${v.colorName || ""} ${
        v.sizeName || ""
      }`.toLowerCase();
      return text.includes(kw);
    });
  }, [variants, q]);

  const openEdit = (v) => {
    setEditing(v);
    setForm({
      stock: v.stock ?? "",
      extraPrice: v.extraPrice ?? "",
      imageUrl: v.imageUrl ?? "",
    });
    setOpen(true);
  };

  const closeEdit = () => {
    setOpen(false);
    setEditing(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const save = async () => {
    if (!editing?.variantId) return;

    // validate nhẹ
    const stockNum = Number(form.stock);
    const extraNum = Number(form.extraPrice);

    if (!Number.isFinite(stockNum) || stockNum < 0) {
      setErr("Stock không hợp lệ.");
      return;
    }
    if (!Number.isFinite(extraNum) || extraNum < 0) {
      setErr("Extra price không hợp lệ.");
      return;
    }

    try {
      setSaving(true);
      setErr("");

      const payload = {
        stock: stockNum,
        extraPrice: extraNum,
        imageUrl: form.imageUrl?.trim() || "",
      };

      // ✅ Cách 1: Optimistic update theo response trả về
      const res = await adminVariantApi.update(editing.variantId, payload);
      const updated = res.data;

      // IMPORTANT: key đang là variantId (không phải id)
      setVariants((prev) =>
        prev.map((x) => (x.variantId === updated.variantId ? updated : x))
      );

      closeEdit();

      // ✅ Nếu bạn muốn chắc chắn 100% đồng bộ DB: bỏ comment dòng dưới
      // await fetchVariants();
    } catch (e) {
      console.error(e);
      setErr(e?.response?.data?.message || "Cập nhật variant thất bại.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-page">
      <AdminToolbar
        title="Quản lý chi tiết sản phẩm (Variants)"
        onSearch={setQ}
        searchPlaceholder="Tìm theo tên SP / màu / size..."
        left={
          <div className="ms-3">
            <Link
              className="btn btn-outline-secondary btn-sm"
              to="/admin/products"
            >
              ← Quay lại sản phẩm
            </Link>
          </div>
        }
        right={
          <button
            className="btn btn-outline-primary btn-sm"
            onClick={fetchVariants}
          >
            Tải lại
          </button>
        }
      />

      {err && <div className="alert alert-danger">{err}</div>}

      <AdminCard
        title={`Product ID: ${productId}`}
        subtitle={`Tổng variants: ${variants.length}`}
      >
        {loading ? (
          <div className="text-muted">Đang tải variants...</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Sản phẩm</th>
                  <th>Màu</th>
                  <th>Size</th>
                  <th>Giá thêm</th>
                  <th>Tồn kho</th>
                  <th>Ảnh</th>
                  <th style={{ width: 120 }}></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((v) => (
                  <tr key={v.variantId}>
                    <td>{v.variantId}</td>
                    <td>{v.productName}</td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <span
                          style={{
                            width: 12,
                            height: 12,
                            borderRadius: 999,
                            display: "inline-block",
                            background: v.colorCode || "#ccc",
                            border: "1px solid #ddd",
                          }}
                        />
                        <span>{v.colorName}</span>
                      </div>
                    </td>
                    <td>{v.sizeName}</td>
                    <td>{fmt(v.extraPrice)}₫</td>
                    <td>
                      <b>{v.stock}</b>
                    </td>
                    <td>
                      {v.imageUrl ? (
                        <img
                          src={v.imageUrl}
                          alt=""
                          style={{
                            width: 48,
                            height: 48,
                            objectFit: "cover",
                            borderRadius: 8,
                          }}
                          onError={(e) =>
                            (e.currentTarget.style.display = "none")
                          }
                        />
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>
                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => openEdit(v)}
                      >
                        Sửa
                      </button>
                    </td>
                  </tr>
                ))}

                {!filtered.length && (
                  <tr>
                    <td colSpan={8} className="text-center text-muted py-4">
                      Không có variant nào.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </AdminCard>

      {/* Modal edit */}
      {open && (
        <div className="admin-modal-backdrop" onClick={closeEdit}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-head">
              <div>
                <div className="admin-modal-title">
                  Sửa Variant #{editing?.variantId}
                </div>
                <div className="text-muted small">
                  {editing?.productName} • {editing?.colorName} • Size{" "}
                  {editing?.sizeName}
                </div>
              </div>
              <button className="btn btn-light btn-sm" onClick={closeEdit}>
                ✕
              </button>
            </div>

            <div className="admin-modal-body">
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Tồn kho</label>
                  <input
                    className="form-control"
                    name="stock"
                    value={form.stock}
                    onChange={handleChange}
                    type="number"
                    min="0"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Giá thêm</label>
                  <input
                    className="form-control"
                    name="extraPrice"
                    value={form.extraPrice}
                    onChange={handleChange}
                    type="number"
                    min="0"
                  />
                </div>

                <div className="col-12">
                  <label className="form-label">Image URL</label>
                  <input
                    className="form-control"
                    name="imageUrl"
                    value={form.imageUrl}
                    onChange={handleChange}
                    placeholder="https://..."
                  />
                </div>

                {form.imageUrl && (
                  <div className="col-12">
                    <label className="form-label">Preview</label>
                    <div>
                      <img
                        src={form.imageUrl}
                        alt=""
                        style={{
                          width: 120,
                          height: 120,
                          objectFit: "cover",
                          borderRadius: 12,
                        }}
                        onError={(e) =>
                          (e.currentTarget.style.display = "none")
                        }
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="admin-modal-foot">
              <button
                className="btn btn-outline-secondary"
                onClick={closeEdit}
                disabled={saving}
              >
                Hủy
              </button>
              <button
                className="btn btn-primary"
                onClick={save}
                disabled={saving}
              >
                {saving ? "Đang lưu..." : "Lưu thay đổi"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProductVariantsPage;
