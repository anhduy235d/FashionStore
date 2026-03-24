import axiosClient from "../axiosClient";

const adminColorApi = {
  getAll() {
    return axiosClient.get("/admin/colors");
  },
  create(data) {
    // { name, colorCode }
    return axiosClient.post("/admin/colors", data);
  },
  update(id, data) {
    return axiosClient.put(`/admin/colors/${id}`, data);
  },
  remove(id) {
    return axiosClient.delete(`/admin/colors/${id}`);
  },
};

export default adminColorApi;
