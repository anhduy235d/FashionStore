// src/api/admin/adminOrderApi.js
import axiosClient from "../axiosClient";

const adminOrderApi = {
  getAll: () => axiosClient.get("/admin/orders"),

  getDetail: (id) => axiosClient.get(`/admin/orders/${id}`),

  updateStatus: (id, status) =>
    axiosClient.put(`/admin/orders/${id}/status`, { status }),

  markPaid: (id, paid) =>
    axiosClient.put(`/admin/orders/${id}/paid`, null, { params: { paid } }),

  markDelivered: (id) => axiosClient.put(`/admin/orders/${id}/delivered`),

  cancel: (id) => axiosClient.put(`/admin/orders/${id}/cancel`),
};

export default adminOrderApi;
