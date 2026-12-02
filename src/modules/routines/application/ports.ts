import type { RoutineRepository } from "../domain/routine.repository";

export interface RoutineModulePorts {
  routineRepository: RoutineRepository;
}
