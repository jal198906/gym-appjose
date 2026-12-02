export interface RoutineExerciseCatalogItem {
  id: string;
  slug: string;
  name: string;
  nameEs: string;
  exerciseType: string;
  equipment: string;
  primaryMuscle: string;
  frames: string[];
  defaultRestSeconds: number;
}

export interface RoutineExercise {
  id: string;
  routineId: string;
  exerciseId: string;
  position: number;
  targetSets: number | null;
  targetReps: number | null;
  targetDurationSeconds: number | null;
  exercise: RoutineExerciseCatalogItem;
}

export interface Routine {
  id: string;
  userId: string;
  name: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
  exercises: RoutineExercise[];
}

export interface RoutineSummary {
  id: string;
  name: string;
  description: string | null;
  exerciseCount: number;
  createdAt: Date;
}

export interface CreateRoutineExerciseInput {
  exerciseId: string;
  position: number;
  targetSets?: number | null;
  targetReps?: number | null;
  targetDurationSeconds?: number | null;
}

export interface CreateRoutineInput {
  userId: string;
  name: string;
  description?: string | null;
  exercises: CreateRoutineExerciseInput[];
}
