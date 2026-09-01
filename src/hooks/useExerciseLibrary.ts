import { useExerciseDataContext } from '../context/exerciseData/ExerciseDataProvider';

export function useExerciseLibrary() {
  const { libraryRepository, isReady, isLoading, error } = useExerciseDataContext();

  return {
    exercises: isReady ? libraryRepository.getAll() : [],
    loading: isLoading,
    error,
  };
}
