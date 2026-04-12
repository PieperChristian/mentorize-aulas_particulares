import { Router } from "express";
import { authMiddleware } from "../../../middlewares/auth.js";
import { z } from "zod";
import { prisma } from "../../../lib/prisma.js";
import bcrypt from "bcrypt";

const usuariosRouter = Router();

const updateProfileSchema = z.object({
  telefone: z.string().min(10).optional(),
  senha: z.string().min(6).optional(),
});

usuariosRouter.put("/perfil", authMiddleware, async (req, res, next) => {
  try {
    const data = updateProfileSchema.parse(req.body);

    const updateData: any = {};
    if (data.telefone) updateData.telefone = data.telefone;
    if (data.senha) updateData.senhaHash = await bcrypt.hash(data.senha, 10);

    const updatedUser = await prisma.usuario.update({
      where: { id: req.usuarioId },
      data: updateData,
      select: { id: true, nome: true, email: true, tipoUsuario: true, telefone: true },
    });

    res.json(updatedUser);
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ message: "Dados inválidos", details: error });
      return;
    }
    next(error);
  }
});

export { usuariosRouter };
