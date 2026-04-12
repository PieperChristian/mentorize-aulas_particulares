import { Router } from "express";

import { authRouter } from "../modules/auth/routes/auth.routes.js";
import { aulasRouter } from "../modules/aulas/routes/aulas.routes.js";
import { solicitacoesRouter } from "../modules/solicitacoes/routes/solicitacoes.routes.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    app: "Mentorize API",
    sprint: "Sprint 2",
    status: "Catálogo liberado"
  });
});

router.use("/auth", authRouter);
router.use("/aulas", aulasRouter);
router.use("/solicitacoes", solicitacoesRouter);

export { router };

