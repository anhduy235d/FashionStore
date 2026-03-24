import axiosClient from "../axiosClient";

const adminSizeApi = {
  getAll() {
    return axiosClient.get("/admin/sizes");
  },
  create(data) {
    // { name }
    return axiosClient.post("/admin/sizes", data);
  },
  update(id, data) {
    return axiosClient.put(`/admin/sizes/${id}`, data);
  },
  remove(id) {
    return axiosClient.delete(`/admin/sizes/${id}`);
  },
};

export default adminSizeApi;
