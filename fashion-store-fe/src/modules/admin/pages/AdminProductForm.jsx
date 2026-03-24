import React, { useEffect, useMemo, useState } from "react";
import adminCategoryApi from "../../../api/admin/adminCategoryApi";
import adminColorApi from "../../../api/admin/adminColorApi";
import adminSizeApi from "../../../api/admin/adminSizeApi";
import AdminModal from "../components/AdminModal";

const emptyProduct = {
  name: "",
  description: "",
  basePrice: 0,
  weight: 0.3,
  categoryId: "",
  visible: true,
  imageUrl: "",
  variants: [],
};

const AdminProductForm = ({ open, onClose, onSubmit, initialData }) => {
  const [form, setForm] = useState(emptyProduct);
  const [cats, setCats] = useState([]);
  const [colors, setColors] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!open) return;
    setErr("");

    const load = async () => {
      const [cRes, colorRes, sizeRes] = await Promise.all([
        adminCategoryApi.getAll({}),
        adminColorApi.getAll(),
        adminSizeApi.getAll(),
      ]);
      setCats(cRes.data || []);
      setColors(colorRes.data || []);
      setSizes(sizeRes.data || []);
    };

    load().catch(() => setErr("Không tải được dữ liệu danh mục/màu/size"));
  }, [open]);

  useEffect(() => {
    if (!open) return;
    if (initialData) {
      setForm({
        name: initialData.name || "",
        description: initialData.description || "",
        basePrice: initialData.basePrice ?? 0,
        weight: initialData.weight ?? 0.3,
        categoryId: initialData.categoryId ?? "",
        visible: initialData.visible ?? true,
        imageUrl: initialData.imageUrl || "",
        variants: (initialData.variants || []).map((v) => ({
          colorId: v.colorId ?? null,
          sizeId: v.sizeId ?? null,
          extraPrice: v.extraPrice ?? 0,
          stock: v.stock ?? 0,
          imageUrl: v.imageUrl || "",
        })),
      });
    } else {
      setForm(emptyProduct);
    }
  }, [open, initialData]);

  const canSubmit = useMemo(() => {
    if (!form.name.trim()) return false;
    if (!form.categoryId) return false;
    if (form.basePrice === null || form.basePrice < 0) return false;
    if (form.weight === null || form.weight <= 0) return false;
    return true;
  }, [form]);

  const addVariant = () => {
    setForm((p) => ({
      ...p,
      variants: [
        ...(p.variants || []),
        { colorId: "", sizeId: "", extraPrice: 0, stock: 0, imageUrl: "" },
      ],
    }));
  };

  const removeVariant = (idx) => {
    setForm((p) => ({
      ...p,
      variants: (p.variants || []).filter((_, i) => i !== idx),
    }));
  };

  const updateVariant = (idx, patch) => {
    setForm((p) => ({
      ...p,
      variants: (p.variants || []).map((v, i) =>
        i === idx ? { ...v, ...patch } : v
      ),
    }));
  };

  const submit = () => {
    setErr("");
    try {
      if (!canSubmit) throw new Error("Vui lòng nhập đủ thông tin bắt buộc");
      const variants = (form.variants || []).map((v) => ({
        colorId: Number(v.colorId),
        sizeId: Number(v.sizeId),
        extraPrice: Number(v.extraPrice || 0),
        stock: Number(v.stock || 0),
        imageUrl: v.imageUrl || "",
      }));

      // check trùng colorId+sizeId
      const seen = new Set();
      for (const v of variants) {
        const key = `${v.colorId}_${v.sizeId}`;
        if (seen.has(key))
          throw new Error(`Trùng variant (colorId+sizeId): ${key}`);
        seen.add(key);
      }

      const payload = {
        name: form.name,
        description: form.description,
        basePrice: Number(form.basePrice),
        weight: Number(form.weight),
        categoryId: Number(form.categoryId),
        visible: Boolean(form.visible),
        imageUrl: form.imageUrl || "",
        variants,
      };

      onSubmit?.(payload);
    } catch (e) {
      setErr(e.message || "Lỗi dữ liệu");
    }
  };

  return (
    <AdminModal
      open={open}
      title={
        initialData?.id ? `Sửa sản phẩm #${initialData.id}` : "Thêm sản phẩm"
      }
      onClose={onClose}
      size="xl"
      footer={
        <>
          <button className="btn btn-light" onClick={onClose}>
            Hủy
          </button>
          <button
            className="btn btn-dark"
            onClick={submit}
            disabled={!canSubmit}
          >
            Lưu
          </button>
        </>
      }
    >
      {err && <div className="alert alert-danger">{err}</div>}

      <div className="row g-3">
        <div className="col-lg-8">
          <label className="form-label">Tên sản phẩm *</label>
          <input
            className="form-control"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          />
        </div>
        <div className="col-lg-4">
          <label className="form-label">Danh mục *</label>
          <select
            className="form-select"
            value={form.categoryId}
            onChange={(e) =>
              setForm((p) => ({ ...p, categoryId: e.target.value }))
            }
          >
            <option value="">-- Chọn --</option>
            {cats.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.gender})
              </option>
            ))}
          </select>
        </div>

        <div className="col-lg-3">
          <label className="form-label">Giá gốc *</label>
          <input
            type="number"
            className="form-control"
            value={form.basePrice}
            onChange={(e) =>
              setForm((p) => ({ ...p, basePrice: e.target.value }))
            }
            min={0}
          />
        </div>
        <div className="col-lg-3">
          <label className="form-label">Trọng lượng (kg) *</label>
          <input
            type="number"
            className="form-control"
            value={form.weight}
            onChange={(e) => setForm((p) => ({ ...p, weight: e.target.value }))}
            step="0.01"
            min={0}
          />
        </div>
        <div className="col-lg-3">
          <label className="form-label">Hiển thị</label>
          <select
            className="form-select"
            value={String(form.visible)}
            onChange={(e) =>
              setForm((p) => ({ ...p, visible: e.target.value === "true" }))
            }
          >
            <option value="true">Có</option>
            <option value="false">Không</option>
          </select>
        </div>
        <div className="col-lg-3">
          <label className="form-label">Ảnh đại diện (URL)</label>
          <input
            className="form-control"
            value={form.imageUrl}
            onChange={(e) =>
              setForm((p) => ({ ...p, imageUrl: e.target.value }))
            }
            placeholder="https://..."
          />
        </div>

        <div className="col-12">
          <label className="form-label">Mô tả</label>
          <textarea
            className="form-control"
            rows={3}
            value={form.description}
            onChange={(e) =>
              setForm((p) => ({ ...p, description: e.target.value }))
            }
          />
        </div>

        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <div className="fw-semibold">Variants</div>
            <button
              className="btn btn-outline-dark btn-sm"
              onClick={addVariant}
            >
              + Thêm variant
            </button>
          </div>

          <div className="table-responsive mt-2">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th style={{ width: 160 }}>Màu</th>
                  <th style={{ width: 140 }}>Size</th>
                  <th style={{ width: 140 }}>Extra</th>
                  <th style={{ width: 120 }}>Stock</th>
                  <th>Ảnh (URL)</th>
                  <th style={{ width: 80 }} />
                </tr>
              </thead>
              <tbody>
                {(form.variants || []).map((v, idx) => (
                  <tr key={idx}>
                    <td>
                      <select
                        className="form-select"
                        value={v.colorId}
                        onChange={(e) =>
                          updateVariant(idx, { colorId: e.target.value })
                        }
                      >
                        <option value="">--</option>
                        {colors.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name} {c.colorCode ? `(${c.colorCode})` : ""}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <select
                        className="form-select"
                        value={v.sizeId}
                        onChange={(e) =>
                          updateVariant(idx, { sizeId: e.target.value })
                        }
                      >
                        <option value="">--</option>
                        {sizes.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <input
                        type="number"
                        className="form-control"
                        value={v.extraPrice}
                        onChange={(e) =>
                          updateVariant(idx, { extraPrice: e.target.value })
                        }
                        min={0}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        className="form-control"
                        value={v.stock}
                        onChange={(e) =>
                          updateVariant(idx, { stock: e.target.value })
                        }
                        min={0}
                      />
                    </td>
                    <td>
                      <input
                        className="form-control"
                        value={v.imageUrl}
                        onChange={(e) =>
                          updateVariant(idx, { imageUrl: e.target.value })
                        }
                        placeholder="https://..."
                      />
                    </td>
                    <td className="text-end">
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => removeVariant(idx)}
                      >
                        X
                      </button>
                    </td>
                  </tr>
                ))}

                {!form.variants?.length && (
                  <tr>
                    <td colSpan={6} className="text-center text-muted py-3">
                      Chưa có variant
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <small className="text-muted">
            Lưu ý: variant không được trùng (color + size).
          </small>
        </div>
      </div>
    </AdminModal>
  );
};

export default AdminProductForm;
