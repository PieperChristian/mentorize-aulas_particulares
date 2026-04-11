import { z } from "zod";

export const modalidadeSchema = z.enum(["online", "presencial"]);

export const solicitarAulaSchema = z.object({
  aulaId: z.string().uuid(),
  mensagem: z.string().min(5),
  dataHoraSolicitada: z.coerce.date(),
  modalidade: modalidadeSchema
});

export const statusSolicitacaoSchema = z.enum(["pendente", "aceita", "recusada", "contra_proposta"]);
export const statusAgendamentoSchema = z.enum(["agendada", "concluida", "cancelada"]);

export type SolicitarAulaInput = z.infer<typeof solicitarAulaSchema>;
