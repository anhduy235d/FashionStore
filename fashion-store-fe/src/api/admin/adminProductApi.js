import axiosClient from "../axiosClient";

const adminProductApi = {
  getAll() {
    return axiosClient.get("/admin/products");
  },
  getById(id) {
    return axiosClient.get(`/admin/products/${id}`);
  },
  create(data) {
    // AdminProductCreateRequest (có variants)
    return axiosClient.post("/admin/products", data);
  },
  update(id, data) {
    return axiosClient.put(`/admin/products/${id}`, data);
  },
  remove(id) {
    return axiosClient.delete(`/admin/products/${id}`);
  },
};

export default adminProductApi;
