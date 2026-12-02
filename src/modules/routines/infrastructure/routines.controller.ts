import type { Request, Response } from "express";
import { z } from "zod";
import { ValidationError } from "../../../shared/errors/AppError";
import type { createRoutine } from "../application/create-routine.use-case";
import type { deleteRoutine } from "../application/delete-routine.use-case";
import type { getRoutineById } from "../application/get-routine-by-id.use-case";
import type { listRoutines } from "../application/list-routines.use-case";
import type { startRoutineSession } from "../application/start-routine-session.use-case";

const routineExerciseSchema = z.object({
  exerciseId: z.string().min(1, "exerciseId es requerido"),
  position: z.number().int().positive("position debe ser un entero positivo"),
  targetSets: z.number().int().positive("targetSets debe ser un entero positivo").nullable().optional(),
  targetReps: z.number().int().positive("targetReps debe ser un entero positivo").nullable().optional(),
  targetDurationSeconds: z
    .number()
    .int()
    .positive("targetDurationSeconds debe ser un entero positivo")
    .nullable()
    .optional(),
});

const createRoutineSchema = z.object({
  name: z.string().trim().min(1, "name es requerido y no puede estar vacío"),
  description: z.string().trim().nullable().optional(),
  exercises: z
    .array(routineExerciseSchema)
    .min(1, "exercises debe contener al menos 1 ejercicio"),
});

export function createRoutinesController(deps: {
  listRoutines: ReturnType<typeof listRoutines>;
  createRoutine: ReturnType<typeof createRoutine>;
  getRoutineById: ReturnType<typeof getRoutineById>;
  deleteRoutine: ReturnType<typeof deleteRoutine>;
  startRoutineSession: ReturnType<typeof startRoutineSession>;
}) {
  return {
    async list(req: Request, res: Response) {
      const routines = await deps.listRoutines(req.userId as string);
      res.json(routines);
    },

    async create(req: Request, res: Response) {
      const parsed = createRoutineSchema.safeParse(req.body);
      if (!parsed.success) {
        throw new ValidationError(parsed.error.issues[0]?.message ?? "Body inválido");
      }

      const routine = await deps.createRoutine({
        userId: req.userId as string,
        name: parsed.data.name,
        description: parsed.data.description,
        exercises: parsed.data.exercises,
      });
      res.status(201).json(routine);
    },

    async getById(req: Request, res: Response) {
      const routine = await deps.getRoutineById(
        req.userId as string,
        req.params.routineId as string,
      );
      res.json(routine);
    },

    async remove(req: Request, res: Response) {
      await deps.deleteRoutine(req.userId as string, req.params.routineId as string);
      res.status(204).end();
    },

    async start(req: Request, res: Response) {
      const session = await deps.startRoutineSession(
        req.userId as string,
        req.params.routineId as string,
      );
      res.status(201).json(session);
    },
  };
}
