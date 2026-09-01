import { ALL_EXERCISE_DATASET_IDS, type ExerciseDatasetId } from './datasetEnv';
import { getDatasetConfig } from './datasetConfigs';
import type { ExerciseRepositories } from './exerciseRepositoryUtils';
import { RemoteExerciseRepository } from './remoteExerciseRepository';
import type { ExerciseRepository } from './types';

export function createExerciseRepository(datasetId: ExerciseDatasetId): ExerciseRepository {
  return new RemoteExerciseRepository(getDatasetConfig(datasetId));
}

export function createExerciseRepositories(): ExerciseRepositories {
  return Object.fromEntries(
    ALL_EXERCISE_DATASET_IDS.map((datasetId) => [datasetId, createExerciseRepository(datasetId)]),
  ) as ExerciseRepositories;
}

export async function initializeExerciseRepositories(
  repositories: ExerciseRepositories,
): Promise<void> {
  await Promise.all(Object.values(repositories).map((repository) => repository.initialize()));
}
