import { Router } from "express";
import { prisma } from "../../../shared/db/prismaClient";
import { asyncHandler } from "../../../shared/http/asyncHandler";
import { createAuthMiddleware } from "../../users/infrastructure/auth.middleware";
import { usersModule } from "../../users/infrastructure/composition";
import { createRoutine } from "../application/create-routine.use-case";
import { deleteRoutine } from "../application/delete-routine.use-case";
import { getRoutineById } from "../application/get-routine-by-id.use-case";
import { listRoutines } from "../application/list-routines.use-case";
import type { RoutineModulePorts } from "../application/ports";
import { startRoutineSession } from "../application/start-routine-session.use-case";
import { PrismaRoutineRepository } from "./prisma-routine.repository";
import { createRoutinesController } from "./routines.controller";

const ports: RoutineModulePorts = {
  routineRepository: new PrismaRoutineRepository(prisma),
};

const controller = createRoutinesController({
  listRoutines: listRoutines(ports),
  createRoutine: createRoutine(ports),
  getRoutineById: getRoutineById(ports),
  deleteRoutine: deleteRoutine(ports),
  startRoutineSession: startRoutineSession(ports),
});

const authMiddleware = createAuthMiddleware(usersModule.ports.tokenService);

export const routinesRouter = Router();
routinesRouter.use(authMiddleware);

routinesRouter.get("/", asyncHandler(controller.list));
routinesRouter.post("/", asyncHandler(controller.create));
routinesRouter.get("/:routineId", asyncHandler(controller.getById));
routinesRouter.delete("/:routineId", asyncHandler(controller.remove));
routinesRouter.post("/:routineId/start", asyncHandler(controller.start));
