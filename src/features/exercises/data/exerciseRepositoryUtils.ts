import type { Exercise } from '../model/exercise';
import type { ExerciseDatasetId } from './datasetEnv';
import type { ExerciseRepository } from './types';

export type ExerciseRepositories = Record<ExerciseDatasetId, ExerciseRepository>;

export function getAllExercises(repositories: ExerciseRepositories): Exercise[] {
  return Object.values(repositories).flatMap((repository) => repository.getAll());
}

export function resolveExercise(
  repositories: ExerciseRepositories,
  exerciseId: string,
  exerciseDataset?: ExerciseDatasetId,
): Exercise | undefined {
  if (exerciseDataset) {
    return repositories[exerciseDataset]?.getById(exerciseId);
  }

  for (const repository of Object.values(repositories)) {
    const exercise = repository.getById(exerciseId);
    if (exercise) {
      return exercise;
    }
  }

  return undefined;
}

export function collectRepositoryErrors(repositories: ExerciseRepositories): string[] {
  return Object.values(repositories)
    .map((repository) => repository.error)
    .filter((error): error is string => Boolean(error));
}
