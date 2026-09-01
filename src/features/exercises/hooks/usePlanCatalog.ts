import { EXERCISE_DATASETS, type ExerciseDatasetId } from '../data/datasetEnv';
import { useExerciseDataContext } from '../context';
import type { PlanExerciseResolver } from '../../plans/data/planQueries';

export function usePlanCatalog() {
  const { libraryRepository, planCatalogRepository, isReady, isLoading, error } =
    useExerciseDataContext();

  const resolveExercise: PlanExerciseResolver = (exerciseId, exerciseDataset) => {
    if (!isReady) {
      return undefined;
    }

    const repository =
      exerciseDataset === EXERCISE_DATASETS.exercisesDataset
        ? libraryRepository
        : planCatalogRepository;

    return repository.getById(exerciseId);
  };

  return {
    resolveExercise,
    loading: isLoading,
    error,
  };
}
