import React, { useEffect, useMemo, useState } from "react";
import adminColorApi from "../../../api/admin/adminColorApi";
import AdminToolbar from "../components/AdminToolbar";
import AdminCard from "../components/AdminCard";
import AdminModal from "../components/AdminModal";
import ConfirmDialog from "../components/ConfirmDialog";
import Pagination from "../components/Pagination";

const emptyForm = { name: "", colorCode: "#000000" };

const AdminColorPage = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [confirm, setConfirm] = useState({ open: false, id: null });
  const [err, setErr] = useState("");

  const fetchData = async () => {
    setErr("");
    setLoading(true);
    try {
      const res = await adminColorApi.getAll();
      setRows(res.data || []);
    } catch (e) {
      setErr(e.response?.data?.message || "Không tải được màu");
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
      const name = (x.name || "").toLowerCase();
      const code = (x.colorCode || "").toLowerCase();
      return !q || name.includes(q) || code.includes(q);
    });
  }, [rows, search]);

  const total = filtered.length;
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);
  useEffect(() => setPage(1), [search]);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setOpenForm(true);
  };

  const openEdit = (row) => {
    setEditing(row);
    setForm({ name: row.name || "", colorCode: row.colorCode || "#000000" });
    setOpenForm(true);
  };

  const submit = async () => {
    setErr("");
    try {
      if (!form.name.trim()) throw new Error("Tên màu không được rỗng");
      const code = form.colorCode?.trim();
      if (!/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(code)) {
        throw new Error("Color code không hợp lệ. Ví dụ: #000 hoặc #000000");
      }

      const payload = { name: form.name, colorCode: code };
      if (editing?.id) await adminColorApi.update(editing.id, payload);
      else await adminColorApi.create(payload);

      setOpenForm(false);
      await fetchData();
    } catch (e) {
      setErr(e.response?.data?.message || e.message || "Lỗi thao tác");
    }
  };

  const doDelete = async () => {
    setErr("");
    try {
      await adminColorApi.remove(confirm.id);
      setConfirm({ open: false, id: null });
      await fetchData();
    } catch (e) {
      setErr(e.response?.data?.message || "Không thể xóa");
    }
  };

  return (
    <div>
      <AdminToolbar
        title="Màu sắc"
        searchValue={search}
        onSearchChange={setSearch}
        right={
          <>
            <button className="btn btn-dark" onClick={openCreate}>
              + Thêm màu
            </button>
          </>
        }
      />

      {err && <div className="alert alert-danger">{err}</div>}

      <AdminCard
        title="Danh sách"
        right={
          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={fetchData}
          >
            {loading ? "Đang tải..." : "Refresh"}
          </button>
        }
      >
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th style={{ width: 80 }}>ID</th>
                <th>Tên</th>
                <th style={{ width: 220 }}>Mã màu</th>
                <th style={{ width: 160 }} className="text-end">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody>
              {paged.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td className="fw-semibold">{r.name}</td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <span
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: 4,
                          background: r.colorCode || "#ccc",
                          border: "1px solid #ddd",
                        }}
                      />
                      <code>{r.colorCode}</code>
                    </div>
                  </td>
                  <td className="text-end">
                    <button
                      className="btn btn-outline-primary btn-sm me-2"
                      onClick={() => openEdit(r)}
                    >
                      Sửa
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => setConfirm({ open: true, id: r.id })}
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
              {!paged.length && (
                <tr>
                  <td colSpan={4} className="text-center text-muted py-4">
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

      <AdminModal
        open={openForm}
        title={editing ? `Sửa màu #${editing.id}` : "Thêm màu"}
        onClose={() => setOpenForm(false)}
        footer={
          <>
            <button
              className="btn btn-light"
              onClick={() => setOpenForm(false)}
            >
              Hủy
            </button>
            <button className="btn btn-dark" onClick={submit}>
              Lưu
            </button>
          </>
        }
        size="md"
      >
        <div className="row g-3">
          <div className="col-12">
            <label className="form-label">Tên màu</label>
            <input
              className="form-control"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="Ví dụ: Đen"
            />
          </div>
          <div className="col-12">
            <label className="form-label">Color code</label>
            <div className="d-flex gap-2">
              <input
                className="form-control"
                value={form.colorCode}
                onChange={(e) =>
                  setForm((p) => ({ ...p, colorCode: e.target.value }))
                }
                placeholder="#000000"
              />
              <input
                type="color"
                className="form-control form-control-color"
                value={form.colorCode}
                onChange={(e) =>
                  setForm((p) => ({ ...p, colorCode: e.target.value }))
                }
                title="Pick"
              />
            </div>
          </div>
        </div>
      </AdminModal>

      <ConfirmDialog
        open={confirm.open}
        title="Xóa màu"
        message="Bạn chắc chắn muốn xóa màu này?"
        onClose={() => setConfirm({ open: false, id: null })}
        onConfirm={doDelete}
      />
    </div>
  );
};

export default AdminColorPage;
