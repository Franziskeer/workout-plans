import { getAllExercises } from '../data/exerciseRepositoryUtils';
import { useExerciseDataContext } from '../context';

export function useExerciseLibrary() {
  const { repositories, isReady, isLoading, error } = useExerciseDataContext();

  return {
    exercises: isReady ? getAllExercises(repositories) : [],
    loading: isLoading,
    error,
  };
}
