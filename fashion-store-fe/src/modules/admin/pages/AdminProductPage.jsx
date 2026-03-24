import React, { useEffect, useMemo, useState } from "react";
import adminProductApi from "../../../api/admin/adminProductApi";
import AdminToolbar from "../components/AdminToolbar";
import AdminCard from "../components/AdminCard";
import ConfirmDialog from "../components/ConfirmDialog";
import Pagination from "../components/Pagination";
import AdminProductForm from "./AdminProductForm";
import { Link } from "react-router-dom";

const AdminProductPage = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const [confirm, setConfirm] = useState({ open: false, id: null });
  const [err, setErr] = useState("");

  const fetchData = async () => {
    setErr("");
    setLoading(true);
    try {
      const res = await adminProductApi.getAll();
      setRows(res.data || []);
    } catch (e) {
      setErr(e.response?.data?.message || "Không tải được sản phẩm");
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
      const cat = (x.categoryName || "").toLowerCase();
      return !q || name.includes(q) || cat.includes(q);
    });
  }, [rows, search]);

  const total = filtered.length;
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);
  useEffect(() => setPage(1), [search]);

  const openCreate = () => {
    setEditing(null);
    setOpenForm(true);
  };

  const openEdit = async (id) => {
    setErr("");
    try {
      const res = await adminProductApi.getById(id);
      setEditing(res.data);
      setOpenForm(true);
    } catch (e) {
      setErr(e.response?.data?.message || "Không tải được chi tiết sản phẩm");
    }
  };

  const submitForm = async (payload) => {
    setErr("");
    try {
      if (editing?.id) {
        await adminProductApi.update(editing.id, payload);
      } else {
        await adminProductApi.create(payload);
      }
      setOpenForm(false);
      setEditing(null);
      await fetchData();
    } catch (e) {
      setErr(e.response?.data?.message || "Lỗi lưu sản phẩm");
    }
  };

  const doDelete = async () => {
    setErr("");
    try {
      await adminProductApi.remove(confirm.id);
      setConfirm({ open: false, id: null });
      await fetchData();
    } catch (e) {
      setErr(e.response?.data?.message || "Không thể xóa");
    }
  };

  return (
    <div>
      <AdminToolbar
        title="Sản phẩm"
        searchValue={search}
        onSearchChange={setSearch}
        right={
          <>
            <button className="btn btn-dark" onClick={openCreate}>
              + Thêm sản phẩm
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
                <th style={{ width: 90 }}>Ảnh</th>
                <th>Tên</th>
                <th>Danh mục</th>
                <th style={{ width: 120 }}>Giá gốc</th>
                <th style={{ width: 110 }}>Hiển thị</th>
                <th style={{ width: 160 }} className="text-end">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody>
              {paged.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>
                    {r.imageUrl ? (
                      <img
                        src={r.imageUrl}
                        alt=""
                        style={{
                          width: 56,
                          height: 56,
                          objectFit: "cover",
                          borderRadius: 8,
                        }}
                      />
                    ) : (
                      <div
                        className="bg-light border"
                        style={{ width: 56, height: 56, borderRadius: 8 }}
                      />
                    )}
                  </td>
                  <td className="fw-semibold">{r.name}</td>
                  <td className="text-muted">{r.categoryName}</td>
                  <td>{Number(r.basePrice || 0).toLocaleString("vi-VN")} đ</td>
                  <td>
                    {r.visible ? (
                      <span className="badge text-bg-success">ON</span>
                    ) : (
                      <span className="badge text-bg-secondary">OFF</span>
                    )}
                  </td>
                  <td className="text-end">
                    <Link
                      className="btn btn-outline-dark btn-sm me-2"
                      to={`/admin/products/${r.id}/variants`}
                    >
                      {" "}
                      Variants
                    </Link>
                    <button
                      className="btn btn-outline-primary btn-sm me-2"
                      onClick={() => openEdit(r.id)}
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
                  <td colSpan={7} className="text-center text-muted py-4">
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

      <AdminProductForm
        open={openForm}
        onClose={() => {
          setOpenForm(false);
          setEditing(null);
        }}
        initialData={editing}
        onSubmit={submitForm}
      />

      <ConfirmDialog
        open={confirm.open}
        title="Xóa sản phẩm"
        message="Bạn chắc chắn muốn xóa sản phẩm này? (Backend sẽ set is_deleted=true)"
        onClose={() => setConfirm({ open: false, id: null })}
        onConfirm={doDelete}
      />
    </div>
  );
};

export default AdminProductPage;
