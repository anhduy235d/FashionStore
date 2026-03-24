import axiosClient from "./axiosClient";

const orderApi = {
  checkout: (payload) => axiosClient.post("/orders/checkout", payload),

  myOrders: () => axiosClient.get("/orders/my"),

  myOrderDetail: (id) => axiosClient.get(`/orders/my/${id}`),

  cancelMyOrder: (id) => axiosClient.put(`/orders/my/${id}/cancel`),
    createMomoPayment: (orderId) =>
    axiosClient.post(`/payments/momo/create/${orderId}`),
    
  createVnpayPayment: (orderId) =>
    axiosClient.post(`/payments/vnpay/create/${orderId}`),
};

export default orderApi;
