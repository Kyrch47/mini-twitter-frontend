import * as z from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "O nome precisa ter pelo menos 2 caracteres"),
  email: z.email("Informe um e-mail valido"),
  password: z.string().min(4, "A senha precisa ter pelo menos 4 caracteres"),
});

export type RegisterSchema = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.email("Informe um e-mail válido"),
  password: z.string().min(1, "A senha é obrigatória"),
});

export type LoginSchema = z.infer<typeof loginSchema>;
