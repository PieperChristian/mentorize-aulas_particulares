import { Router } from "express";

import { authRouter } from "../modules/auth/routes/auth.routes.js";
import { aulasRouter } from "../modules/aulas/routes/aulas.routes.js";
import { solicitacoesRouter } from "../modules/solicitacoes/routes/solicitacoes.routes.js";
import { agendamentosRouter } from "../modules/agendamentos/routes/agendamentos.routes.js";
import { usuariosRouter } from "../modules/usuarios/routes/usuarios.routes.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    app: "Mentorize API",
    sprint: "Sprint 4",
    status: "Dashboard do Aluno e Polimento"
  });
});

router.use("/auth", authRouter);
router.use("/aulas", aulasRouter);
router.use("/solicitacoes", solicitacoesRouter);
router.use("/agendamentos", agendamentosRouter);
router.use("/usuarios", usuariosRouter);

export { router };

