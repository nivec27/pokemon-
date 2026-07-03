import { z } from "zod";
import { POKEMON_TYPES, RARIDADE_OPTIONS } from "@/types";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "E-mail é obrigatório")
    .email("E-mail inválido")
    .transform((val) => val.toLowerCase().trim()),
  password: z.string().min(1, "Senha é obrigatória"),
});

export const registerSchema = z
  .object({
    name: z
      .string()
      .min(2, "Nome deve ter no mínimo 2 caracteres")
      .max(100, "Nome deve ter no máximo 100 caracteres")
      .transform((val) => val.trim()),
    email: z
      .string()
      .min(1, "E-mail é obrigatório")
      .email("E-mail inválido")
      .transform((val) => val.toLowerCase().trim()),
    password: z
      .string()
      .min(6, "Senha deve ter no mínimo 6 caracteres")
      .max(100, "Senha deve ter no máximo 100 caracteres"),
    confirmPassword: z.string().min(1, "Confirmação de senha é obrigatória"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

export const pokemonCardSchema = z.object({
  nome: z
    .string()
    .min(2, "Nome deve ter no mínimo 2 caracteres")
    .max(100, "Nome deve ter no máximo 100 caracteres")
    .transform((val) => val.trim()),
  tipo: z.enum(POKEMON_TYPES, {
    errorMap: () => ({ message: "Selecione um tipo válido" }),
  }),
  hp: z.coerce
    .number({
      invalid_type_error: "HP deve ser um número",
    })
    .int("HP deve ser um número inteiro")
    .min(10, "HP mínimo é 10")
    .max(999, "HP máximo é 999"),
  ataquePrincipal: z
    .string()
    .min(2, "Ataque principal deve ter no mínimo 2 caracteres")
    .max(100, "Ataque principal deve ter no máximo 100 caracteres")
    .transform((val) => val.trim()),
  descricao: z
    .string()
    .min(10, "Descrição deve ter no mínimo 10 caracteres")
    .max(500, "Descrição deve ter no máximo 500 caracteres")
    .transform((val) => val.trim()),
  imagem: z
    .string()
    .min(1, "URL da imagem é obrigatória")
    .url("URL da imagem inválida")
    .transform((val) => val.trim()),
  raridade: z.enum(RARIDADE_OPTIONS, {
    errorMap: () => ({ message: "Selecione uma raridade válida" }),
  }),
});

export const searchSchema = z.object({
  query: z.string().max(100).optional().default(""),
  page: z.coerce.number().int().min(1).optional().default(1),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type PokemonCardFormValues = z.infer<typeof pokemonCardSchema>;
