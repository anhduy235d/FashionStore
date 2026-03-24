import axiosClient from "./axiosClient";

const reviewApi = {
  create: (payload) => {
    return axiosClient.post("/reviews", payload);
  },
  getByProduct: (productId) =>
    axiosClient.get(`/reviews/product/${productId}`),
};

export default reviewApi;
