import type {
  Routine,
  RoutineExercise,
  RoutineExerciseCatalogItem,
  RoutineSummary,
} from "../domain/routine.entity";

export interface RoutineSummaryDTO {
  id: string;
  name: string;
  description: string | null;
  exerciseCount: number;
  createdAt: Date;
}

export interface RoutineExerciseDTO {
  id: string;
  position: number;
  targetSets: number | null;
  targetReps: number | null;
  targetDurationSeconds: number | null;
  exercise: RoutineExerciseCatalogItem;
}

export interface RoutineDetailDTO {
  id: string;
  name: string;
  description: string | null;
  createdAt: Date;
  exercises: RoutineExerciseDTO[];
}

export function toRoutineSummaryDTO(routine: RoutineSummary): RoutineSummaryDTO {
  return {
    id: routine.id,
    name: routine.name,
    description: routine.description,
    exerciseCount: routine.exerciseCount,
    createdAt: routine.createdAt,
  };
}

export function toRoutineExerciseDTO(item: RoutineExercise): RoutineExerciseDTO {
  return {
    id: item.id,
    position: item.position,
    targetSets: item.targetSets,
    targetReps: item.targetReps,
    targetDurationSeconds: item.targetDurationSeconds,
    exercise: {
      id: item.exercise.id,
      slug: item.exercise.slug,
      name: item.exercise.name,
      nameEs: item.exercise.nameEs,
      exerciseType: item.exercise.exerciseType,
      equipment: item.exercise.equipment,
      primaryMuscle: item.exercise.primaryMuscle,
      frames: item.exercise.frames,
      defaultRestSeconds: item.exercise.defaultRestSeconds,
    },
  };
}

export function toRoutineDetailDTO(routine: Routine): RoutineDetailDTO {
  return {
    id: routine.id,
    name: routine.name,
    description: routine.description,
    createdAt: routine.createdAt,
    exercises: routine.exercises.map(toRoutineExerciseDTO),
  };
}
