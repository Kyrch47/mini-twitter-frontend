import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => {
    const token = response.data?.token;

    localStorage.setItem("auth_token", token);

    return response;
  },
  (e) => Promise.reject(e),
);

export default api;
