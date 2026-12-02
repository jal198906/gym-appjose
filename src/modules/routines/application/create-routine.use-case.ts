import { ValidationError } from "../../../shared/errors/AppError";
import type { CreateRoutineInput } from "../domain/routine.entity";
import type { RoutineModulePorts } from "./ports";
import { toRoutineDetailDTO, type RoutineDetailDTO } from "./routine.dto";

export function createRoutine(ports: RoutineModulePorts) {
  return async (input: CreateRoutineInput): Promise<RoutineDetailDTO> => {
    const uniqueExerciseIds = Array.from(new Set(input.exercises.map((item) => item.exerciseId)));
    const existingIds = await ports.routineRepository.findExistingExerciseIds(uniqueExerciseIds);
    const existingSet = new Set(existingIds);
    const missingIds = uniqueExerciseIds.filter((id) => !existingSet.has(id));

    if (missingIds.length > 0) {
      throw new ValidationError(
        `Uno o más ejercicios no existen en el catálogo: ${missingIds.join(", ")}`,
      );
    }

    const routine = await ports.routineRepository.create(input);
    return toRoutineDetailDTO(routine);
  };
}
