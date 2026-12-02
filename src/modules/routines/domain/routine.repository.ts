import type { WorkoutSession } from "../../workouts/domain/workout.entity";
import type { CreateRoutineInput, Routine, RoutineSummary } from "./routine.entity";

export interface RoutineRepository {
  listByUser(userId: string): Promise<RoutineSummary[]>;
  findById(routineId: string): Promise<Routine | null>;
  findOwner(routineId: string): Promise<string | null>;
  findExistingExerciseIds(exerciseIds: string[]): Promise<string[]>;
  create(input: CreateRoutineInput): Promise<Routine>;
  delete(routineId: string): Promise<void>;
  hasActiveWorkoutSession(userId: string): Promise<boolean>;
  createSessionFromRoutine(
    userId: string,
    exercises: Array<{ exerciseId: string; position: number }>,
  ): Promise<WorkoutSession>;
}
