import { Router } from "express";

import { prisma } from "../../../lib/prisma.js";
import { getAulasQuerySchema } from "../../../../../shared/schemas/aula.schema.js";

const aulasRouter = Router();

aulasRouter.get("/", async (req, res, next) => {
  try {
    const filters = getAulasQuerySchema.parse(req.query);

    const where: any = {
      ativo: true
    };

    if (filters.disciplina) {
      where.disciplina = {
        nome: {
          contains: filters.disciplina,
          mode: "insensitive"
        }
      };
    }

    if (filters.professor) {
      where.professor = {
        nome: {
          contains: filters.professor,
          mode: "insensitive"
        }
      };
    }

    if (filters.maxPreco) {
      where.precoHora = {
        lte: filters.maxPreco
      };
    }

    const aulas = await prisma.aula.findMany({
      where,
      include: {
        professor: {
          select: {
            nome: true,
            telefone: true,
            destaque: true
          }
        },
        disciplina: {
          select: { nome: true }
        }
      },
      orderBy: [
        { destaque: "desc" },
        { dataHoraCriacao: "desc" }
      ]
    });

    res.status(200).json(aulas);
  } catch (error) {
    next(error);
  }
});

export { aulasRouter };
