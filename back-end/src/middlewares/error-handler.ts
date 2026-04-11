import type { NextFunction, Request, Response } from "express";

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({
    message: "Rota não encontrada",
    code: "NOT_FOUND"
  });
}

export function globalErrorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  const statusCode = typeof err === "object" && err !== null && "status" in err ? Number((err as { status: number }).status) : 500;
  const message =
    typeof err === "object" && err !== null && "message" in err ? String((err as { message: string }).message) : "Erro interno do servidor";

  res.status(Number.isNaN(statusCode) ? 500 : statusCode).json({
    message,
    code: "INTERNAL_ERROR"
  });
}
