import exercisesData from '../../../assets/exercises.json';
import type { Exercise } from '../../models/exercise';

const exercises = exercisesData as Exercise[];
const exercisesById = new Map(exercises.map((exercise) => [exercise.id, exercise]));

export function getAllExercises(): Exercise[] {
  return exercises;
}

export function getExerciseById(id: string): Exercise | undefined {
  return exercisesById.get(id);
}

export function resolveExercise(exerciseId: string): Exercise | undefined {
  return getExerciseById(exerciseId);
}
