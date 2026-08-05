import type { Exercise } from '../models/exercise';
import type { Plan, PlanDay, PlanExercise } from '../models/plan';
import { readPlanById, readPlans } from '../repositories/plansRepository';
import { getExercises } from './exerciseService';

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

// Los datos de un plan sólo guardan ids de ejercicio. El servicio los resuelve
// para que las pantallas no dependan de la estructura de la biblioteca.
export function getPlanDaysWithExercises(plan: Plan): PlanDayWithExercises[] {
  const exercises = getExercises();

  return plan.days.map((day) => ({
    ...day,
    exercises: day.exercises.flatMap((planExercise) => {
      const exercise = exercises.find((item) => item.id === planExercise.exerciseId);
      return exercise ? [{ ...planExercise, exercise }] : [];
    }),
  }));
}
