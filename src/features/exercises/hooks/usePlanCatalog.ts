import { useExerciseDataContext } from '../context';

export function usePlanCatalog() {
  const { planCatalogRepository, isReady, isLoading, error } = useExerciseDataContext();

  return {
    exercises: isReady ? planCatalogRepository.getAll() : [],
    loading: isLoading,
    error,
  };
}
