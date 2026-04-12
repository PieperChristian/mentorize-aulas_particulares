import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

import { env } from "../config/env.js";

interface JwtPayload {
  sub: string;
  tipoUsuario: "aluno" | "professor" | "admin";
}

declare global {
  namespace Express {
    interface Request {
      usuarioId?: string;
      tipoUsuario?: "aluno" | "professor" | "admin";
    }
  }
}

export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

  if (!token) {
    res.status(401).json({ message: "Não autorizado: Token não encontrado" });
    return;
  }

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;

    req.usuarioId = decoded.sub;
    req.tipoUsuario = decoded.tipoUsuario;

    next();
  } catch (error) {
    res.status(401).json({ message: "Não autorizado: Token inválido ou expirado" });
    return;
  }
}
