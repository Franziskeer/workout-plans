import type { Exercise } from '../../exercises/model/exercise';
import type { ExerciseDatasetId } from '../../exercises/data/datasetEnv';
import type { Plan, PlanDay, PlanExercise } from '../model/plan';
import { readPlanById, readPlans } from './plansRepository';

export type PlanExerciseWithDetails = PlanExercise & {
  exercise: Exercise;
};

export type PlanDayWithExercises = Omit<PlanDay, 'exercises'> & {
  exercises: PlanExerciseWithDetails[];
};

export type PlanExerciseResolver = (
  exerciseId: string,
  exerciseDataset?: ExerciseDatasetId,
) => Exercise | undefined;

export function getPlans(): Plan[] {
  return readPlans();
}

export function getPlan(planId: string): Plan | undefined {
  return readPlanById(planId);
}

export function getPlanExerciseCount(plan: Plan): number {
  return plan.days.reduce((total, day) => total + day.exercises.length, 0);
}

function resolvePlanExerciseDataset(
  plan: Plan,
  planExercise: PlanExercise,
): ExerciseDatasetId | undefined {
  return planExercise.exerciseDataset ?? plan.exerciseDataset;
}

export function getPlanDaysWithExercises(
  plan: Plan,
  resolveExercise: PlanExerciseResolver,
): PlanDayWithExercises[] {
  return plan.days.map((day) => ({
    ...day,
    exercises: day.exercises.flatMap((planExercise) => {
      const exercise = resolveExercise(
        planExercise.exerciseId,
        resolvePlanExerciseDataset(plan, planExercise),
      );
      return exercise ? [{ ...planExercise, exercise }] : [];
    }),
  }));
}
