import axiosClient from "../axiosClient";

const adminReturnApi = {
  // ADMIN: danh sách phiếu đổi trả
  list: () => axiosClient.get("/admin/returns"),

  // ADMIN: chi tiết phiếu
  detail: (id) => axiosClient.get(`/admin/returns/${id}`),

  // ADMIN: cập nhật trạng thái
  updateStatus: (id, payload) => axiosClient.put(`/admin/returns/${id}/status`, payload),
};

export default adminReturnApi;
