import { useExerciseDataContext } from '../context/exerciseData/ExerciseDataProvider';

export function usePlanCatalog() {
  const { planCatalogRepository, isReady, isLoading, error } = useExerciseDataContext();

  return {
    exercises: isReady ? planCatalogRepository.getAll() : [],
    loading: isLoading,
    error,
  };
}
