import React, { useEffect, useMemo, useState } from "react";
import adminCategoryApi from "../../../api/admin/adminCategoryApi";
import AdminToolbar from "../components/AdminToolbar";
import AdminCard from "../components/AdminCard";
import AdminModal from "../components/AdminModal";
import ConfirmDialog from "../components/ConfirmDialog";
import Pagination from "../components/Pagination";

const emptyForm = { name: "", gender: "Nam", description: "" };

const AdminCategoryPage = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("ALL");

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
      const res = await adminCategoryApi.getAll(
        genderFilter !== "ALL" ? { gender: genderFilter } : {},
      );
      setRows(res.data || []);
    } catch (e) {
      setErr(e.response?.data?.message || "Không tải được danh mục");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line
  }, [genderFilter]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (rows || []).filter((x) => {
      const name = (x.name || "").toLowerCase();
      const gender = (x.gender || "").toLowerCase();
      return !q || name.includes(q) || gender.includes(q);
    });
  }, [rows, search]);

  const total = filtered.length;
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => setPage(1), [search, genderFilter]);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setOpenForm(true);
  };

  const openEdit = (row) => {
    setEditing(row);
    setForm({
      name: row.name || "",
      gender: row.gender || "Nam",
      description: row.description || "",
    });
    setOpenForm(true);
  };

  const submit = async () => {
    setErr("");
    try {
      if (!form.name.trim()) throw new Error("Tên danh mục không được rỗng");
      if (!form.gender) throw new Error("Giới tính không hợp lệ");

      const payload = {
        name: form.name,
        gender: form.gender,
        description: form.description,
      };

      if (editing?.id) {
        await adminCategoryApi.update(editing.id, payload);
      } else {
        await adminCategoryApi.create(payload);
      }
      setOpenForm(false);
      await fetchData();
    } catch (e) {
      setErr(e.response?.data?.message || e.message || "Lỗi thao tác");
    }
  };

  const doDelete = async () => {
    setErr("");
    try {
      await adminCategoryApi.remove(confirm.id);
      setConfirm({ open: false, id: null });
      await fetchData();
    } catch (e) {
      setErr(e.response?.data?.message || "Không thể xóa");
    }
  };

  return (
    <div>
      <AdminToolbar
        title="Danh mục"
        searchValue={search}
        onSearchChange={setSearch}
        right={
          <>
            <select
              className="form-select"
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
            >
              <option value="ALL">Tất cả</option>
              <option value="Nam">Nam</option>
              <option value="Nu">Nữ</option>
            </select>

            <button className="btn btn-dark" onClick={openCreate}>
              + Thêm danh mục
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
                <th style={{ width: 120 }}>Giới tính</th>
                {/* <th>Tổng sản phẩm</th> */}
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
                    <span className="badge text-bg-light">{r.gender}</span>
                  </td>
                  {/* <td>{r.totalProducts}</td> */}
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
        title={editing ? `Sửa danh mục #${editing.id}` : "Thêm danh mục"}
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
      >
        <div className="row g-3">
          <div className="col-md-7">
            <label className="form-label">Tên danh mục</label>
            <input
              className="form-control"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="Ví dụ: Áo thun"
            />
          </div>
          <div className="col-md-5">
            <label className="form-label">Giới tính</label>
            <select
              className="form-select"
              value={form.gender}
              onChange={(e) =>
                setForm((p) => ({ ...p, gender: e.target.value }))
              }
            >
              <option value="Nam">Nam</option>
              <option value="Nu">Nữ</option>
            </select>
          </div>

          <div className="col-12">
            <label className="form-label">Mô tả (optional)</label>
            <textarea
              className="form-control"
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm((p) => ({ ...p, description: e.target.value }))
              }
            />
          </div>
        </div>
      </AdminModal>

      <ConfirmDialog
        open={confirm.open}
        title="Xóa danh mục"
        message="Bạn chắc chắn muốn xóa danh mục này? (Nếu danh mục đang có sản phẩm, backend sẽ chặn)"
        onClose={() => setConfirm({ open: false, id: null })}
        onConfirm={doDelete}
      />
    </div>
  );
};

export default AdminCategoryPage;
