import { useMemo } from 'react';
import { resolveExercise } from '../data/exerciseRepositoryUtils';
import { useExerciseDataContext } from '../context';

export function useExercise(exerciseId: string) {
  const { repositories, isReady } = useExerciseDataContext();

  return useMemo(() => {
    if (!isReady) {
      return undefined;
    }

    return resolveExercise(repositories, exerciseId);
  }, [exerciseId, isReady, repositories]);
}
