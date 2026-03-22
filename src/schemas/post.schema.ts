import * as z from "zod";

export const createPostSchema = z.object({
  title: z.string().trim().min(3, "Título deve ter pelo menos 3 caracteres"),
  content: z.string().trim().min(1, "Conteúdo é obrigatório"),
  image: z
    .union([
      z.string().trim().url("Informe uma URL válida para a imagem"),
      z.literal(""),
    ])
    .optional(),
});

export type CreatePostSchema = z.infer<typeof createPostSchema>;
