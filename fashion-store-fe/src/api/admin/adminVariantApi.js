import axiosClient from "../axiosClient";

const adminVariantApi = {
  // GET /api/admin/products/{productId}/variants
  listByProduct(productId) {
    return axiosClient.get(`/admin/products/${productId}/variants`);
  },

  // PUT /api/admin/variants/{variantId}
  update(variantId, data) {
    return axiosClient.put(`/admin/variants/${variantId}`, data);
  },
};

export default adminVariantApi;
