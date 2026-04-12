import { z } from "zod";

export const getAulasQuerySchema = z.object({
  disciplina: z.string().optional(),
  professor: z.string().optional(),
  maxPreco: z.coerce.number().optional()
});

export type GetAulasQuery = z.infer<typeof getAulasQuerySchema>;
