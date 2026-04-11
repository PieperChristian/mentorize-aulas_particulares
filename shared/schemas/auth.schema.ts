import { z } from "zod";

export const userRoleSchema = z.enum(["aluno", "professor", "admin"]);

export const registerSchema = z.object({
  nome: z.string().min(3),
  email: z.string().email(),
  senha: z.string().min(8),
  tipoUsuario: userRoleSchema
});

export const loginSchema = z.object({
  email: z.string().email(),
  senha: z.string().min(8),
  manterConectado: z.boolean().optional().default(false)
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
