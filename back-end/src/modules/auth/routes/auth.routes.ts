import { Router } from "express";

import { AuthController } from "../controllers/auth.controller.js";

const authController = new AuthController();
const authRouter = Router();

authRouter.post("/register", authController.register.bind(authController));
authRouter.post("/login", authController.login.bind(authController));
authRouter.post("/logout", authController.logout.bind(authController));

export { authRouter };
