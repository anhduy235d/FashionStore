import React, { useEffect, useState } from "react";
import adminDashboardApi from "../../../api/admin/adminDashboardApi";
import "../../../styles/admin/admin-dashboard.css";

const today = new Date().toISOString().slice(0, 10);

const AdminDashboardPage = () => {
  const [summary, setSummary] = useState(null);
  const [revenue, setRevenue] = useState([]);
  const [statusStats, setStatusStats] = useState([]);

  const [from, setFrom] = useState(today);
  const [to, setTo] = useState(today);

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    try {
      const [s, r, o] = await Promise.all([
        adminDashboardApi.getSummary(),
        adminDashboardApi.getRevenueByDay(from, to),
        adminDashboardApi.getOrdersByStatus(from, to),
      ]);
      setSummary(s.data);
      setRevenue(r.data);
      setStatusStats(o.data);
    } catch (err) {
      console.error("Dashboard error:", err);
    }
  };

  return (
    <div>
      <h2 className="admin-page-title mb-3">Dashboard</h2>

      {/* ===== SUMMARY ===== */}
      {summary && (
        <div className="dashboard-grid">
          <div className="dashboard-card">
            <span>Đơn hàng</span>
            <h3>{summary.totalOrders}</h3>
          </div>
          <div className="dashboard-card">
            <span>Doanh thu</span>
            <h3>{summary.totalRevenue.toLocaleString()} vn₫</h3>
          </div>
          <div className="dashboard-card">
            <span>Đã thanh toán</span>
            <h3>{summary.paidOrders}</h3>
          </div>
          <div className="dashboard-card">
            <span>Chờ xử lý</span>
            <h3>{summary.pendingOrders}</h3>
          </div>
        </div>
      )}

      {/* ===== FILTER ===== */}
      <div className="dashboard-filter">
        <input
          type="date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        />
        <input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
        <button className="btn btn-main" onClick={loadAll}>
          Thống kê
        </button>
      </div>

      {/* ===== REVENUE TABLE ===== */}
      <div className="admin-card mt-3">
        <div className="admin-card-head">
          <div className="admin-card-title">Doanh thu theo ngày</div>
        </div>
        <div className="admin-card-body">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Ngày</th>
                <th>Doanh thu</th>
              </tr>
            </thead>
            <tbody>
              {revenue.map((r, idx) => (
                <tr key={idx}>
                  <td>{r.date}</td>
                  <td>{r.revenue.toLocaleString()} ₫</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== STATUS ===== */}
      <div className="admin-card mt-3">
        <div className="admin-card-head">
          <div className="admin-card-title">Đơn hàng theo trạng thái</div>
        </div>
        <div className="admin-card-body">
          {statusStats.map((s, idx) => (
            <span key={idx} className="admin-badge info me-2">
              {s.status}: {s.count}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
