import React, { useEffect, useMemo, useState } from "react";
import adminSizeApi from "../../../api/admin/adminSizeApi";
import AdminToolbar from "../components/AdminToolbar";
import AdminCard from "../components/AdminCard";
import AdminModal from "../components/AdminModal";
import ConfirmDialog from "../components/ConfirmDialog";
import Pagination from "../components/Pagination";

const emptyForm = { name: "" };

const AdminSizePage = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [confirm, setConfirm] = useState({ open: false, id: null });
  const [err, setErr] = useState("");

  const fetchData = async () => {
    setErr("");
    setLoading(true);
    try {
      const res = await adminSizeApi.getAll();
      setRows(res.data || []);
    } catch (e) {
      setErr(e.response?.data?.message || "Không tải được size");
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
      return !q || name.includes(q);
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
    setForm({ name: row.name || "" });
    setOpenForm(true);
  };

  const submit = async () => {
    setErr("");
    try {
      if (!form.name.trim()) throw new Error("Tên size không được rỗng");

      const payload = { name: form.name };
      if (editing?.id) await adminSizeApi.update(editing.id, payload);
      else await adminSizeApi.create(payload);

      setOpenForm(false);
      await fetchData();
    } catch (e) {
      setErr(e.response?.data?.message || e.message || "Lỗi thao tác");
    }
  };

  const doDelete = async () => {
    setErr("");
    try {
      await adminSizeApi.remove(confirm.id);
      setConfirm({ open: false, id: null });
      await fetchData();
    } catch (e) {
      setErr(e.response?.data?.message || "Không thể xóa");
    }
  };

  return (
    <div>
      <AdminToolbar
        title="Size"
        searchValue={search}
        onSearchChange={setSearch}
        right={
          <button className="btn btn-dark" onClick={openCreate}>
            + Thêm size
          </button>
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
                  <td colSpan={3} className="text-center text-muted py-4">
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
        title={editing ? `Sửa size #${editing.id}` : "Thêm size"}
        onClose={() => setOpenForm(false)}
        size="md"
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
      >
        <label className="form-label">Tên size</label>
        <input
          className="form-control"
          value={form.name}
          onChange={(e) => setForm({ name: e.target.value })}
          placeholder="Ví dụ: S / M / L"
        />
      </AdminModal>

      <ConfirmDialog
        open={confirm.open}
        title="Xóa size"
        message="Bạn chắc chắn muốn xóa size này?"
        onClose={() => setConfirm({ open: false, id: null })}
        onConfirm={doDelete}
      />
    </div>
  );
};

export default AdminSizePage;
