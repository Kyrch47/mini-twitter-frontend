import axios, { AxiosHeaders } from "axios";
import { getStoredAuthToken, setAuthToken } from "../utils/auth";

const api = axios.create({
  baseURL: "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = getStoredAuthToken();

  if (token) {
    const headers = AxiosHeaders.from(config.headers);
    headers.set("Authorization", `Bearer ${token}`);
    config.headers = headers;
  }

  return config;
});

api.interceptors.response.use(
  (response) => {
    const token = response.data?.token;

    if (typeof token === "string" && token.length > 0) {
      setAuthToken(token);
    }

    return response;
  },
  (e) => Promise.reject(e),
);

export default api;
