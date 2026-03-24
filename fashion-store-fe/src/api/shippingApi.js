import axiosClient from "./axiosClient";

const shippingApi = {
  // TÍNH PHÍ SHIP (GET + params)
  calcFee: ({ toDistrictId, toWardCode, totalQuantity }) =>
    axiosClient.get("/shipping/fee", {
      params: {
        toDistrictId,
        toWardCode,
        totalQuantity,
      },
    }),

  getProvinces: () => axiosClient.get("/shipping/provinces"),

  getDistricts: (provinceId) =>
    axiosClient.get("/shipping/districts", {
      params: { provinceId },
    }),

  getWards: (districtId) =>
    axiosClient.get("/shipping/wards", {
      params: { districtId },
    }),
};

export default shippingApi;
