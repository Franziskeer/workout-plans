import { useExerciseDataContext } from '../context';

export function useExerciseLibrary() {
  const { libraryRepository, isReady, isLoading, error } = useExerciseDataContext();

  return {
    exercises: isReady ? libraryRepository.getAll() : [],
    loading: isLoading,
    error,
  };
}
