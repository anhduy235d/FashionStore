import axiosClient from "./axiosClient";

const cartApi = {
  // Lấy giỏ hàng hiện tại (session)
  getCart: () => {
    return axiosClient.get("/cart");
  },

  // Thêm 1 item: { variantId, quantity }
  addItem: (payload) => {
    return axiosClient.post("/cart/add", payload);
  },

  // Cập nhật số lượng: { variantId, quantity }
  updateQuantity: (payload) => {
    return axiosClient.put("/cart/update-qty", payload);
  },

  // Xóa 1 item khỏi giỏ 
  removeItem: (itemId) => {
    return axiosClient.delete(`/cart/items/${itemId}`);
  },

  // Xóa sạch giỏ
  clear: () => {
    return axiosClient.delete("/cart/clear");
  },
};

export default cartApi;
