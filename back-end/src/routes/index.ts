import { Router } from "express";

import { authRouter } from "../modules/auth/routes/auth.routes.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    app: "Mentorize API",
    sprint: "Sprint 0",
    status: "estrutura-base pronta"
  });
});

router.use("/auth", authRouter);

export { router };

