import type { PrismaClient } from "@prisma/client";
import type { WorkoutSession } from "../../workouts/domain/workout.entity";
import type { CreateRoutineInput, Routine, RoutineSummary } from "../domain/routine.entity";
import type { RoutineRepository } from "../domain/routine.repository";

const routineDetailInclude = {
  exercises: {
    orderBy: { position: "asc" as const },
    include: {
      exercise: {
        select: {
          id: true,
          slug: true,
          name: true,
          nameEs: true,
          exerciseType: true,
          equipment: true,
          primaryMuscle: true,
          frames: true,
          defaultRestSeconds: true,
        },
      },
    },
  },
};

const workoutSessionInclude = {
  exercises: {
    orderBy: { position: "asc" as const },
    include: {
      sets: { orderBy: { setNumber: "asc" as const } },
    },
  },
};

export class PrismaRoutineRepository implements RoutineRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async listByUser(userId: string): Promise<RoutineSummary[]> {
    const routines = await this.prisma.routine.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: {
        _count: {
          select: { exercises: true },
        },
      },
    });

    return routines.map((routine) => ({
      id: routine.id,
      name: routine.name,
      description: routine.description,
      exerciseCount: routine._count.exercises,
      createdAt: routine.createdAt,
    }));
  }

  findById(routineId: string): Promise<Routine | null> {
    return this.prisma.routine.findUnique({
      where: { id: routineId },
      include: routineDetailInclude,
    });
  }

  async findOwner(routineId: string): Promise<string | null> {
    const record = await this.prisma.routine.findUnique({
      where: { id: routineId },
      select: { userId: true },
    });
    return record?.userId ?? null;
  }

  async findExistingExerciseIds(exerciseIds: string[]): Promise<string[]> {
    const records = await this.prisma.exercise.findMany({
      where: { id: { in: exerciseIds } },
      select: { id: true },
    });
    return records.map((record) => record.id);
  }

  create(input: CreateRoutineInput): Promise<Routine> {
    return this.prisma.routine.create({
      data: {
        userId: input.userId,
        name: input.name,
        description: input.description ?? null,
        exercises: {
          create: input.exercises.map((item) => ({
            exerciseId: item.exerciseId,
            position: item.position,
            targetSets: item.targetSets ?? null,
            targetReps: item.targetReps ?? null,
            targetDurationSeconds: item.targetDurationSeconds ?? null,
          })),
        },
      },
      include: routineDetailInclude,
    });
  }

  async delete(routineId: string): Promise<void> {
    await this.prisma.routine.delete({
      where: { id: routineId },
    });
  }

  async hasActiveWorkoutSession(userId: string): Promise<boolean> {
    const count = await this.prisma.workoutSession.count({
      where: { userId, finishedAt: null },
    });
    return count > 0;
  }

  createSessionFromRoutine(
    userId: string,
    exercises: Array<{ exerciseId: string; position: number }>,
  ): Promise<WorkoutSession> {
    return this.prisma.workoutSession.create({
      data: {
        userId,
        exercises: {
          create: exercises.map((item) => ({
            exerciseId: item.exerciseId,
            position: item.position,
          })),
        },
      },
      include: workoutSessionInclude,
    });
  }
}
