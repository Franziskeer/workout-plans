import exercisesData from '../data/exercises.json';
import type { Exercise } from '../models/exercise';

const storedExercises = exercisesData as Exercise[];

export function readExercises(): Exercise[] {
  return storedExercises;
}
