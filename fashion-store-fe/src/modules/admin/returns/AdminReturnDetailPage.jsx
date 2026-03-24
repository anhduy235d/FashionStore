import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import adminReturnApi from "../../../api/admin/adminReturnApi";
import ReturnStatusBadge from "../components/ReturnStatusBadge";
import ReturnItemTable from "../components/ReturnItemTable";

const formatDate = (iso) => (iso ? new Date(iso).toLocaleString("vi-VN") : "-");
const formatMoney = (v) => Number(v || 0).toLocaleString("vi-VN") + "₫";

const AdminReturnDetailPage = () => {
  const { id } = useParams(); // returnId
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // update status
  const [status, setStatus] = useState("CHO_XAC_NHAN");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const fetchDetail = async () => {
    try {
      setErr("");
      setMsg("");
      setLoading(true);
      const res = await adminReturnApi.detail(id);
      setData(res.data);
      setStatus(res.data?.status || "CHO_XAC_NHAN");
    } catch (e) {
      console.error("admin return detail error:", e?.response || e);
      const code = e?.response?.status;
      if (code === 401)
        setErr("Bạn chưa đăng nhập (ADMIN) hoặc token hết hạn.");
      else if (code === 403)
        setErr("Bạn không có quyền ADMIN để truy cập API này.");
      else
        setErr(e?.response?.data?.message || "Không tải được chi tiết phiếu.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetail();
  }, [id]);

  const canUpdate = useMemo(() => {
    // tuỳ nghiệp vụ, bạn có thể chặn không cho update nếu đã hủy/hoàn tất
    const s = (data?.status || "").toUpperCase();
    if (s === "DA_HUY" || s === "HOAN_TAT") return false;
    return true;
  }, [data?.status]);

  const doUpdateStatus = async () => {
    if (!canUpdate) return;
    if (!window.confirm("Bạn chắc chắn muốn cập nhật trạng thái phiếu này?"))
      return;

    try {
      setSaving(true);
      setMsg("");
      setErr("");

      const payload = {
        status,
        note: note?.trim() || null,
      };

      await adminReturnApi.updateStatus(id, payload);
      setMsg("Cập nhật trạng thái thành công!");
      await fetchDetail();
    } catch (e) {
      console.error("update status error:", e?.response || e);
      setErr(e?.response?.data?.message || "Cập nhật trạng thái thất bại.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: "20px 0" }}>
        <div className="text-muted">Đang tải chi tiết phiếu...</div>
      </div>
    );
  }

  if (err) {
    return (
      <div className="container" style={{ padding: "20px 0" }}>
        <div className="alert alert-danger">{err}</div>
        <div className="d-flex gap-2">
          <Link
            to="/admin/returns"
            className="btn btn-outline-secondary btn-sm"
          >
            Quay lại danh sách
          </Link>
          <button className="btn btn-dark btn-sm" onClick={() => fetchDetail()}>
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="container" style={{ padding: "20px 0" }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h3 className="mb-1">Chi tiết phiếu đổi/trả #{data.id}</h3>
          <div className="text-muted small">
            Order: <b>#{data.orderId}</b> • Tạo lúc:{" "}
            {formatDate(data.createdAt)}
          </div>
        </div>

        <div className="d-flex gap-2">
          <Link
            to="/admin/returns"
            className="btn btn-outline-secondary btn-sm"
          >
            Quay lại
          </Link>
          <button
            className="btn btn-outline-dark btn-sm"
            onClick={() => navigate(0)}
          >
            Reload
          </button>
        </div>
      </div>

      {msg && <div className="alert alert-success">{msg}</div>}

      <div className="row g-3">
        <div className="col-lg-8">
          <div className="card p-3 mb-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h5 className="mb-0">Danh sách sản phẩm đổi/trả</h5>
              <div>
                <ReturnStatusBadge status={data.status} />
              </div>
            </div>

            <ReturnItemTable items={data.items} />
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card p-3 mb-3">
            <h5 className="mb-3">Thông tin phiếu</h5>

            <div className="d-flex justify-content-between">
              <span className="text-muted">Loại</span>
              <b>{data.type || "-"}</b>
            </div>

            <div className="d-flex justify-content-between">
              <span className="text-muted">Phí đổi/trả</span>
              <b>{formatMoney(data.returnFee)}</b>
            </div>

            <div className="d-flex justify-content-between">
              <span className="text-muted">Trạng thái</span>
              <b>{data.status}</b>
            </div>

            {data.reason && (
              <div className="mt-2">
                <div className="text-muted small">Lý do (phiếu)</div>
                <div>{data.reason}</div>
              </div>
            )}
          </div>

          <div className="card p-3">
            <h5 className="mb-3">Duyệt / Cập nhật trạng thái</h5>

            {!canUpdate && (
              <div className="alert alert-warning py-2">
                Phiếu đang ở trạng thái <b>{data.status}</b> nên không cho cập
                nhật.
              </div>
            )}

            <label className="form-label small mb-1">Trạng thái</label>
            <select
              className="form-select mb-2"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              disabled={!canUpdate || saving}
            >
              <option value="CHO_XAC_NHAN">Chờ xác nhận</option>
              <option value="DA_DUYET">Duyệt</option>
              <option value="TU_CHOI">Từ chối</option>
              <option value="DANG_XU_LY">Đang xử lý</option>
              <option value="HOAN_TAT">Hoàn tất</option>
              <option value="DA_HUY">Hủy</option>
            </select>

            <label className="form-label small mb-1">Ghi chú (tuỳ chọn)</label>
            <textarea
              className="form-control mb-3"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="VD: Duyệt do sản phẩm lỗi, yêu cầu hoàn tiền..."
              disabled={!canUpdate || saving}
            />

            <button
              className="btn btn-dark w-100"
              onClick={doUpdateStatus}
              disabled={!canUpdate || saving}
            >
              {saving ? "Đang cập nhật..." : "Cập nhật trạng thái"}
            </button>

            <div className="text-muted small mt-2">
              * Admin không cần upload ảnh. Chỉ xem ảnh minh chứng ở bảng sản
              phẩm.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReturnDetailPage;
