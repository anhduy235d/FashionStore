import axiosClient from "../axiosClient";

const adminDashboardApi = {
  getSummary() {
    return axiosClient.get("/admin/dashboard/summary");
  },

  getRevenueByDay(from, to) {
    return axiosClient.get("/admin/dashboard/revenue-by-day", {
      params: { from, to },
    });
  },

  getOrdersByStatus(from, to) {
    return axiosClient.get("/admin/dashboard/orders-by-status", {
      params: { from, to },
    });
  },
};

export default adminDashboardApi;
