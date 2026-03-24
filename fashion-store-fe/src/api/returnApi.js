import axiosClient from "./axiosClient";

const returnApi = {
  createReturn: (payload) => axiosClient.post("/returns", payload),

  myReturns: () => axiosClient.get("/returns/my"),
  myReturnDetail: (id) => axiosClient.get(`/returns/my/${id}`),
  cancelMyReturn: (id) => axiosClient.put(`/returns/my/${id}/cancel`),
  updateMyReturn: (id, payload) => axiosClient.put(`/returns/my/${id}`, payload),

  // NEW: upload ảnh minh chứng
  uploadEvidence: (file) => {
    const formData = new FormData();
    formData.append("file", file);

    return axiosClient.post("/uploads/return-evidence", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};

export default returnApi;
