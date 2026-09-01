import plansData from './plans.json';
import type { Exercise } from '../../models/exercise';
import type { Plan, PlanDay, PlanExercise } from '../../models/plan';

const storedPlans = plansData as Plan[];

export type PlanExerciseWithDetails = PlanExercise & {
  exercise: Exercise;
};

export type PlanDayWithExercises = Omit<PlanDay, 'exercises'> & {
  exercises: PlanExerciseWithDetails[];
};

export type PlanExerciseResolver = (exerciseId: string) => Exercise | undefined;

export function getPlans(): Plan[] {
  return storedPlans;
}

export function getPlan(planId: string): Plan | undefined {
  return storedPlans.find((plan) => plan.id === planId);
}

export function getPlanExerciseCount(plan: Plan): number {
  return plan.days.reduce((total, day) => total + day.exercises.length, 0);
}

export function getPlanDaysWithExercises(
  plan: Plan,
  resolveExercise: PlanExerciseResolver,
): PlanDayWithExercises[] {
  return plan.days.map((day) => ({
    ...day,
    exercises: day.exercises.flatMap((planExercise) => {
      const exercise = resolveExercise(planExercise.exerciseId);
      return exercise ? [{ ...planExercise, exercise }] : [];
    }),
  }));
}
