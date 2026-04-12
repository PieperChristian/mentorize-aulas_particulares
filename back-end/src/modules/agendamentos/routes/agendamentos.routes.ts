import { Router, type Request, type Response, type NextFunction } from "express";
import { z } from "zod";
import { prisma } from "../../../lib/prisma.js";
import { authMiddleware } from "../../../middlewares/auth.js";

const agendamentosRouter = Router();

agendamentosRouter.get("/professor", authMiddleware, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const professorId = req.usuarioId;
    if (req.tipoUsuario !== "professor") {
      res.status(403).json({ message: "Apenas professores podem acessar esta rota" });
      return;
    }

    const solicitacoes = await prisma.solicitacao.findMany({
      where: {
        aula: {
          professorId: professorId
        }
      },
      include: {
        aluno: {
          select: { nome: true, email: true, telefone: true }
        },
        aula: {
          select: { titulo: true, disciplina: { select: { nome: true } } }
        }
      },
      orderBy: { dataHoraCriacao: "desc" }
    });

    res.json(solicitacoes);
  } catch (error) {
    next(error);
  }
});

agendamentosRouter.get("/aluno", authMiddleware, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const alunoId = req.usuarioId;
    if (req.tipoUsuario !== "aluno") {
      res.status(403).json({ message: "Apenas alunos podem acessar esta rota" });
      return;
    }

    const solicitacoes = await prisma.solicitacao.findMany({
      where: { alunoId },
      include: {
        aula: {
          select: { titulo: true, professor: { select: { nome: true, telefone: true } }, disciplina: { select: { nome: true } } }
        }
      },
      orderBy: { dataHoraCriacao: "desc" }
    });

    res.json(solicitacoes);
  } catch (error) {
    next(error);
  }
});

const patchStatusSchema = z.object({
  status: z.enum(["CONFIRMADO", "RECUSADO", "aceita", "recusada"]),
  resposta_professor: z.string().optional()
});

agendamentosRouter.patch("/:id", authMiddleware, async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (req.tipoUsuario !== "professor") {
      res.status(403).json({ message: "Apenas professores podem atualizar solicitações" });
      return;
    }

    const data = patchStatusSchema.parse(req.body);
    const solicitacaoId = req.params.id;

    if (typeof solicitacaoId !== "string") {
      res.status(400).json({ message: "ID de solicitação inválido" });
      return;
    }

    const solicitacao = await prisma.solicitacao.findUnique({
      where: { id: solicitacaoId },
      include: { aula: true }
    });

    if (!solicitacao) {
      res.status(404).json({ message: "Solicitação não encontrada" });
      return;
    }

    if (solicitacao.aula.professorId !== req.usuarioId) {
      res.status(403).json({ message: "Você não tem permissão para alterar esta solicitação" });
      return;
    }

    const statusBd: "aceita" | "recusada" = data.status === "CONFIRMADO" || data.status === "aceita" ? "aceita" : "recusada";

    const solicitacaoAtualizada = await prisma.solicitacao.update({
      where: { id: solicitacaoId },
      data: {
        status: statusBd,
        respostaProfessor: data.resposta_professor
      }
    });

    res.json(solicitacaoAtualizada);
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ message: "Dados inválidos", details: error });
      return;
    }
    next(error);
  }
});

export { agendamentosRouter };
