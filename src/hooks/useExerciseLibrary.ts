import { libraryIndex } from '../lib/exerciseLibrary';
import { getAllExercises } from '../data/exercises/repository';

const allExercises = getAllExercises();

export function useExerciseLibrary() {
  return {
    exercises: allExercises,
    index: libraryIndex,
  };
}
