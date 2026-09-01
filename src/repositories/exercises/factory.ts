import { EXERCISE_DATASETS, getActiveExerciseDatasetId, type ExerciseDatasetId } from './datasetEnv';
import { getDatasetConfig } from './datasetConfigs';
import { RemoteExerciseRepository } from './remoteExerciseRepository';
import type { ExerciseRepository } from './types';

export function createExerciseRepository(datasetId: ExerciseDatasetId): ExerciseRepository {
  return new RemoteExerciseRepository(getDatasetConfig(datasetId));
}

export function createExerciseRepositories(): {
  libraryRepository: ExerciseRepository;
  planCatalogRepository: ExerciseRepository;
} {
  const libraryRepository = createExerciseRepository(getActiveExerciseDatasetId());

  if (getActiveExerciseDatasetId() === EXERCISE_DATASETS.freeExerciseDb) {
    return { libraryRepository, planCatalogRepository: libraryRepository };
  }

  return {
    libraryRepository,
    planCatalogRepository: createExerciseRepository(EXERCISE_DATASETS.freeExerciseDb),
  };
}

export async function initializeExerciseRepositories(
  libraryRepository: ExerciseRepository,
  planCatalogRepository: ExerciseRepository,
): Promise<void> {
  if (libraryRepository === planCatalogRepository) {
    await libraryRepository.initialize();
    return;
  }

  await Promise.all([libraryRepository.initialize(), planCatalogRepository.initialize()]);
}
