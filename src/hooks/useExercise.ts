import { useMemo } from 'react';
import { useExerciseDataContext } from '../context/exerciseData/ExerciseDataProvider';

export function useExercise(exerciseId: string) {
  const { libraryRepository, planCatalogRepository, isReady } = useExerciseDataContext();

  return useMemo(() => {
    if (!isReady) {
      return undefined;
    }

    return (
      libraryRepository.getById(exerciseId) ?? planCatalogRepository.getById(exerciseId)
    );
  }, [exerciseId, isReady, libraryRepository, planCatalogRepository]);
}
