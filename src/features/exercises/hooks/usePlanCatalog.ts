import { resolveExercise } from '../data/exerciseRepositoryUtils';
import { useExerciseDataContext } from '../context';
import type { PlanExerciseResolver } from '../../plans/data/planQueries';

export function usePlanCatalog() {
  const { repositories, isReady, isLoading, error } = useExerciseDataContext();

  const resolvePlanExercise: PlanExerciseResolver = (exerciseId, exerciseDataset) => {
    if (!isReady) {
      return undefined;
    }

    return resolveExercise(repositories, exerciseId, exerciseDataset);
  };

  return {
    resolveExercise: resolvePlanExercise,
    loading: isLoading,
    error,
  };
}
