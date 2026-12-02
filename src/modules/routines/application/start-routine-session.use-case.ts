import { ConflictError, ForbiddenError, NotFoundError } from "../../../shared/errors/AppError";
import { toSessionDTO, type WorkoutSessionDTO } from "../../workouts/application/workout.dto";
import type { RoutineModulePorts } from "./ports";

export function startRoutineSession(ports: RoutineModulePorts) {
  return async (userId: string, routineId: string): Promise<WorkoutSessionDTO> => {
    const routine = await ports.routineRepository.findById(routineId);
    if (!routine) {
      throw new NotFoundError("No existe esa rutina");
    }
    if (routine.userId !== userId) {
      throw new ForbiddenError("Esta rutina no te pertenece");
    }

    const hasActive = await ports.routineRepository.hasActiveWorkoutSession(userId);
    if (hasActive) {
      throw new ConflictError("Ya tienes una sesión de entrenamiento activa en curso");
    }

    const orderedExercises = [...routine.exercises]
      .sort((a, b) => a.position - b.position)
      .map((item) => ({
        exerciseId: item.exerciseId,
        position: item.position,
      }));

    const session = await ports.routineRepository.createSessionFromRoutine(userId, orderedExercises);
    return toSessionDTO(session);
  };
}
