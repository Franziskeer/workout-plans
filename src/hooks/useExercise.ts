import { useMemo } from 'react';
import { getExerciseById } from '../data/exercises/repository';

export function useExercise(exerciseId: string) {
  return useMemo(() => getExerciseById(exerciseId), [exerciseId]);
}
