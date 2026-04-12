import { Router } from "express";

import { prisma } from "../../../lib/prisma.js";
import { solicitarAulaSchema } from "../../../../../shared/schemas/agendamento.schema.js";
import { authMiddleware } from "../../../middlewares/auth.js";

const solicitacoesRouter = Router();

solicitacoesRouter.post("/", authMiddleware, async (req, res, next) => {
  try {
    const data = solicitarAulaSchema.parse(req.body);
    const alunoId = req.usuarioId;

    if (req.tipoUsuario !== "aluno") {
      res.status(403).json({ message: "Apenas alunos podem solicitar aulas" });
      return;
    }

    const aula = await prisma.aula.findUnique({
      where: { id: data.aulaId }
    });

    if (!aula) {
      res.status(404).json({ message: "Aula não encontrada" });
      return;
    }

    const solicitacao = await prisma.solicitacao.create({
      data: {
        alunoId: alunoId!,
        aulaId: data.aulaId,
        mensagem: data.mensagem,
        dataHoraSolicitada: data.dataHoraSolicitada,
        status: "pendente"
      }
    });

    res.status(201).json(solicitacao);
  } catch (error) {
    next(error);
  }
});

export { solicitacoesRouter };
