import axiosClient from "../axiosClient";

const adminPromotionApi = {
  // list all promotions
  getAll: () => axiosClient.get("/admin/promotions"),

  // detail by id
  detail: (id) => axiosClient.get(`/admin/promotions/${id}`),

  // create
  create: (data) => axiosClient.post("/admin/promotions", data),

  // update
  update: (id, data) => axiosClient.put(`/admin/promotions/${id}`, data),

  // delete
  remove: (id) => axiosClient.delete(`/admin/promotions/${id}`),

  // assign products to promotion
  // payload: { productIds: [1,2,3] }
  assignProducts: (promotionId, payload) =>
    axiosClient.put(`/admin/promotions/products/${promotionId}/assign`, payload),
};

export default adminPromotionApi;
