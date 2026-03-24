import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:8080/api/",
  headers: { "Content-Type": "application/json" },
});

// Nếu bạn có JWT thì mở phần này
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default axiosClient;
