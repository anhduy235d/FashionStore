import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import adminOrderApi from "../../../api/admin/adminOrderApi";
import AdminCard from "../components/AdminCard";

const ORDER_STATUSES = [
  { value: "CHO_XAC_NHAN", label: "Chờ xác nhận" },
  { value: "DA_XAC_NHAN", label: "Đã xác nhận" },
  { value: "DANG_GIAO", label: "Đang giao" },
  { value: "HOAN_THANH", label: "Hoàn thành" },
  { value: "DA_HUY", label: "Đã hủy" },
];

const AdminOrderDetail = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const statusLabel = useMemo(() => {
    const map = new Map(ORDER_STATUSES.map((x) => [x.value, x.label]));
    return (v) => map.get(v) || v;
  }, []);

  const load = async () => {
    setErr("");
    setLoading(true);
    try {
      const res = await adminOrderApi.getDetail(id);
      setData(res.data);
    } catch (e) {
      setErr(e.response?.data?.message || "Không tải được đơn");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, [id]);

  const doPaid = async (paid) => {
    setErr("");
    try {
      await adminOrderApi.markPaid(id, paid);
      await load();
    } catch (e) {
      setErr(e.response?.data?.message || "Không cập nhật paid");
    }
  };

  const doStatus = async (status) => {
    setErr("");
    try {
      await adminOrderApi.updateStatus(id, status);
      await load();
    } catch (e) {
      setErr(e.response?.data?.message || "Không cập nhật status");
    }
  };

  const doDelivered = async () => {
    setErr("");
    try {
      await adminOrderApi.markDelivered(id);
      await load();
    } catch (e) {
      setErr(e.response?.data?.message || "Không thể mark delivered");
    }
  };

  const doCancel = async () => {
    setErr("");
    try {
      await adminOrderApi.cancel(id);
      await load();
    } catch (e) {
      setErr(e.response?.data?.message || "Không thể hủy đơn");
    }
  };

  if (loading && !data) return <div>Đang tải...</div>;

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div>
          <div className="fs-4 fw-bold">Đơn hàng #{id}</div>
          <Link to="/admin/orders" className="small">
            ← Quay lại danh sách
          </Link>
        </div>
        <button className="btn btn-outline-secondary" onClick={load}>
          Refresh
        </button>
      </div>

      {err && <div className="alert alert-danger">{err}</div>}

      {data && (
        <div className="row g-3">
          <div className="col-lg-4">
            <AdminCard title="Thông tin đơn">
              <div className="mb-2">
                <div className="text-muted small">Trạng thái</div>
                <div className="fw-semibold">{statusLabel(data.status)}</div>
              </div>

              <div className="mb-2">
                <div className="text-muted small">Paid</div>
                <div className="fw-semibold">{data.paid ? "YES" : "NO"}</div>
              </div>

              <div className="mb-2">
                <div className="text-muted small">Ngày tạo</div>
                <div className="fw-semibold">{data.createdAt || "-"}</div>
              </div>

              <div className="mb-2">
                <div className="text-muted small">DeliveredAt</div>
                <div className="fw-semibold">{data.deliveredAt || "-"}</div>
              </div>

              <hr />

              <div className="d-flex flex-column gap-2">
                <select
                  className="form-select"
                  value={data.status || ""}
                  onChange={(e) => doStatus(e.target.value)}
                >
                  {ORDER_STATUSES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>

                <div className="d-flex gap-2">
                  <button
                    className="btn btn-outline-success w-100"
                    onClick={() => doPaid(true)}
                  >
                    Mark Paid
                  </button>
                  <button
                    className="btn btn-outline-secondary w-100"
                    onClick={() => doPaid(false)}
                  >
                    Unpaid
                  </button>
                </div>

                <button className="btn btn-dark" onClick={doDelivered}>
                  Mark Delivered
                </button>

                <button className="btn btn-outline-danger" onClick={doCancel}>
                  Cancel Order
                </button>
              </div>
            </AdminCard>
          </div>

          <div className="col-lg-8">
            <AdminCard title="Người nhận & thanh toán">
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="text-muted small">Người nhận</div>
                  <div className="fw-semibold">{data.receiverName || "-"}</div>
                </div>
                <div className="col-md-6">
                  <div className="text-muted small">SĐT</div>
                  <div className="fw-semibold">
                    {String(data.receiverPhone || "-")}
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="text-muted small">Customer Email</div>
                  <div className="fw-semibold">{data.customerEmail || "-"}</div>
                </div>
                <div className="col-md-6">
                  <div className="text-muted small">Payment</div>
                  <div className="fw-semibold">
                    {data.paymentMethodName || "-"}
                  </div>
                </div>
              </div>

              <hr />

              <div className="row g-3">
                <div className="col-md-4">
                  <div className="text-muted small">Total</div>
                  <div className="fw-semibold">
                    {Number(data.totalAmount || 0).toLocaleString("vi-VN")} đ
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="text-muted small">Shipping</div>
                  <div className="fw-semibold">
                    {Number(data.shippingFee || 0).toLocaleString("vi-VN")} đ
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="text-muted small">Grand Total</div>
                  <div className="fw-semibold">
                    {Number(data.grandTotal || 0).toLocaleString("vi-VN")} đ
                  </div>
                </div>
              </div>
            </AdminCard>

            <div className="mt-3">
              <AdminCard title="Items">
                <div className="table-responsive">
                  <table className="table align-middle">
                    <thead>
                      <tr>
                        <th>Sản phẩm</th>
                        <th style={{ width: 120 }}>Size</th>
                        <th style={{ width: 140 }}>Màu</th>
                        <th style={{ width: 120 }}>SL</th>
                        <th style={{ width: 160 }} className="text-end">
                          Đơn giá
                        </th>
                        <th style={{ width: 160 }} className="text-end">
                          Thành tiền
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(data.items || []).map((it, idx) => (
                        <tr key={idx}>
                          <td>{it.productName || "-"}</td>
                          <td>{it.size || "-"}</td>
                          <td>{it.color || "-"}</td>
                          <td>{it.quantity ?? "-"}</td>
                          <td className="text-end">
                            {Number(it.unitPrice || 0).toLocaleString("vi-VN")}{" "}
                            đ
                          </td>
                          <td className="text-end">
                            {Number(it.lineTotal || 0).toLocaleString("vi-VN")}{" "}
                            đ
                          </td>
                        </tr>
                      ))}

                      {!data.items?.length && (
                        <tr>
                          <td
                            colSpan={6}
                            className="text-center text-muted py-3"
                          >
                            Không có items
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </AdminCard>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrderDetail;
