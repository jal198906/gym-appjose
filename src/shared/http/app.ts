import path from "node:path";
import cors from "cors";
import express, { type Express } from "express";
import { attribution } from "../config/attribution";
import { exercisesRouter } from "../../modules/exercises/infrastructure/exercises.routes";
import { favoritesRouter } from "../../modules/favorites/infrastructure/favorites.routes";
import { authRouter, usersRouter } from "../../modules/users/infrastructure/users.routes";
import { workoutsRouter } from "../../modules/workouts/infrastructure/workouts.routes";
import { routinesRouter } from "../../modules/routines/infrastructure/routines.routes";
import { overviewRouter } from "../../modules/overview/infrastructure/overview.routes";
import { docsRouter } from "./docs.routes";
import { errorMiddleware } from "./errorMiddleware";

export function createApp(): Express {
  const app = express();

  app.use(cors({
    origin: [
      "http://localhost:4200",
      "http://localhost:8100",
      "http://localhost:3000",
      "http://localhost:8080",
      "capacitor://localhost",
      "ionic://localhost",
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }));
  app.use(express.json());
  app.use("/static", express.static(path.resolve(process.cwd(), "public")));

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/attribution", (_req, res) => {
    res.json(attribution);
  });

  app.use("/api/resumen-general", overviewRouter);
  app.use("/api/datos-completos", overviewRouter);
  app.use("/api/exercises", exercisesRouter);
  app.use("/api/auth", authRouter);
  app.use("/api/users", usersRouter);
  app.use("/api/workouts", workoutsRouter);
  app.use("/api/routines", routinesRouter);
  app.use("/api/favorites", favoritesRouter);

  app.use("/docs", docsRouter);

  app.use(errorMiddleware);

  return app;
}
