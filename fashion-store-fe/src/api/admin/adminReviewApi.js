import axiosClient from "../axiosClient";

const adminReviewApi = {
  getAll: () => axiosClient.get("/admin/reviews"),
  delete: (id) => axiosClient.delete(`/admin/reviews/${id}`),
};

export default adminReviewApi;
