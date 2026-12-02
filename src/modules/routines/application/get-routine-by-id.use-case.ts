import { ForbiddenError, NotFoundError } from "../../../shared/errors/AppError";
import type { RoutineModulePorts } from "./ports";
import { toRoutineDetailDTO, type RoutineDetailDTO } from "./routine.dto";

export function getRoutineById(ports: RoutineModulePorts) {
  return async (userId: string, routineId: string): Promise<RoutineDetailDTO> => {
    const routine = await ports.routineRepository.findById(routineId);
    if (!routine) {
      throw new NotFoundError("No existe esa rutina");
    }
    if (routine.userId !== userId) {
      throw new ForbiddenError("Esta rutina no te pertenece");
    }

    return toRoutineDetailDTO(routine);
  };
}
