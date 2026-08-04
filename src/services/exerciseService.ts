import type { Exercise } from '../models/exercise';
import { readExercises } from '../repositories/exercisesRepository';

const EXERCISE_IMAGE_BASE = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises';

export const EXERCISE_MEDIA_CREDIT = 'Imágenes: Free Exercise DB (dominio público)';

export function getExercises(): Exercise[] {
  return readExercises();
}

export function getExerciseImages(exerciseId: string): string[] {
  return [`${EXERCISE_IMAGE_BASE}/${exerciseId}/0.jpg`, `${EXERCISE_IMAGE_BASE}/${exerciseId}/1.jpg`];
}
