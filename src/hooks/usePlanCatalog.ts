import { resolveExercise } from '../data/exercises/repository';
import type { PlanExerciseResolver } from '../data/plans/repository';

export function usePlanCatalog() {
  const resolvePlanExercise: PlanExerciseResolver = (exerciseId) => resolveExercise(exerciseId);

  return {
    resolveExercise: resolvePlanExercise,
  };
}
