import { ForbiddenError, NotFoundError } from "../../../shared/errors/AppError";
import type { RoutineModulePorts } from "./ports";

export function deleteRoutine(ports: RoutineModulePorts) {
  return async (userId: string, routineId: string): Promise<void> => {
    const ownerId = await ports.routineRepository.findOwner(routineId);
    if (!ownerId) {
      throw new NotFoundError("No existe esa rutina");
    }
    if (ownerId !== userId) {
      throw new ForbiddenError("Esta rutina no te pertenece");
    }

    await ports.routineRepository.delete(routineId);
  };
}
