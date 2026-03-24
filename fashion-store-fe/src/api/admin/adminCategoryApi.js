import axiosClient from "../axiosClient";

const adminCategoryApi = {
  getAll(params = {}) {
    // params: { gender } optional
    return axiosClient.get("/admin/categories", { params });
  },
  create(data) {
    // { name, gender, description? }
    return axiosClient.post("/admin/categories", data);
  },
  update(id, data) {
    return axiosClient.put(`/admin/categories/${id}`, data);
  },
  remove(id) {
    return axiosClient.delete(`/admin/categories/${id}`);
  },
};

export default adminCategoryApi;
