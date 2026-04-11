import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";

import { env } from "./config/env.js";
import { globalErrorHandler, notFoundHandler } from "./middlewares/error-handler.js";
import { router } from "./routes/index.js";

export const app = express();

app.use(
  cors({
    origin: env.CORS_ORIGIN,
    credentials: true
  })
);
app.use(cookieParser());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ ok: true, service: "mentorize-backend" });
});

app.use("/api", router);

app.use(notFoundHandler);
app.use(globalErrorHandler);
