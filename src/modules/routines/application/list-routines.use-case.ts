import type { RoutineModulePorts } from "./ports";
import { toRoutineSummaryDTO, type RoutineSummaryDTO } from "./routine.dto";

export function listRoutines(ports: RoutineModulePorts) {
  return async (userId: string): Promise<RoutineSummaryDTO[]> => {
    const routines = await ports.routineRepository.listByUser(userId);
    return routines.map(toRoutineSummaryDTO);
  };
}
