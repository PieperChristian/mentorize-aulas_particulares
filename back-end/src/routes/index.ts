import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    app: "Mentorize API",
    sprint: "Sprint 0",
    status: "estrutura-base pronta"
  });
});

export { router };
