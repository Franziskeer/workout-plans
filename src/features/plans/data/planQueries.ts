import type { Exercise } from '../../exercises/model/exercise';
import type { Plan, PlanDay, PlanExercise } from '../model/plan';
import { readPlanById, readPlans } from './plansRepository';

export type PlanExerciseWithDetails = PlanExercise & {
  exercise: Exercise;
};

export type PlanDayWithExercises = Omit<PlanDay, 'exercises'> & {
  exercises: PlanExerciseWithDetails[];
};

export function getPlans(): Plan[] {
  return readPlans();
}

export function getPlan(planId: string): Plan | undefined {
  return readPlanById(planId);
}

export function getPlanExerciseCount(plan: Plan): number {
  return plan.days.reduce((total, day) => total + day.exercises.length, 0);
}

export function getPlanDaysWithExercises(
  plan: Plan,
  catalogExercises: Exercise[],
): PlanDayWithExercises[] {
  return plan.days.map((day) => ({
    ...day,
    exercises: day.exercises.flatMap((planExercise) => {
      const exercise = catalogExercises.find((item) => item.id === planExercise.exerciseId);
      return exercise ? [{ ...planExercise, exercise }] : [];
    }),
  }));
}
