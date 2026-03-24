import axiosClient from "./axiosClient";

function buildParams({ keyword, gender, categoryId, page, size }) {
  const params = {};
  if (keyword && keyword.trim() !== "") params.keyword = keyword.trim();
  if (gender && gender !== "ALL") params.gender = gender;
  if (categoryId && categoryId !== "ALL") params.categoryId = categoryId;
  if (page != null) params.page = page;
  if (size != null) params.size = size;
  return params;
}

const productApi = {
  // GET /api/products
  getProducts: (filter = {}) => {
    const params = buildParams(filter);
    return axiosClient.get("/products", { params });
  },

  // GET /api/products/{id}
  getProductById: (id) => axiosClient.get(`/products/${id}`),

  // GET /api/products?keyword=
  search: (keyword = "") => axiosClient.get("/products", { params: { keyword } }),
};

productApi.getById = productApi.getProductById;

export default productApi;
