import axios from "axios";
import api from "./api";
import type { LoginSchema, RegisterSchema } from "../schemas/auth.schema";

export async function registerUser(payload: RegisterSchema) {
  const { data } = await api.post("/auth/register", payload);
  return data;
}

export async function loginUser(payload: LoginSchema) {
  const { data } = await api.post("/auth/login", payload);
  return data;
}

export async function logoutUser() {
  const { data } = await api.post("/auth/logout");
  return data;
}

export function getAuthErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;

    if (typeof data?.error === "string") {
      return data.error;
    }
  }

  return "Ocorreu um erro inesperado. Tente mais tarde.";
}
