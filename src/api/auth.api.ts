import axios from "axios";
import api from "./api";
import type { RegisterSchema } from "../schemas/auth.schema";

export async function registerUser(payload: RegisterSchema) {
  const { data } = await api.post("/auth/register", payload);
  return data;
}

export function getRegisterErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;

    if (typeof data?.error === "string") {
      return data.error;
    }
  }

  return "Ocorreu um erro inesperado. Tente mais tarde.";
}
