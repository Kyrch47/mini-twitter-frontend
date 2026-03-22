import axios, { AxiosHeaders } from "axios";

export const TOKEN_KEY = "auth_token";

const api = axios.create({
  baseURL: "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem(TOKEN_KEY);

    if (token) {
      const headers = AxiosHeaders.from(config.headers);
      headers.set("Authorization", `Bearer ${token}`);
      config.headers = headers;
    }
  }

  return config;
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
