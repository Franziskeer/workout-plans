import { EXERCISE_DATASETS, type ExerciseDatasetId } from './datasetEnv';
import type { DatasetConfig } from './types';
import { mapExercisesDatasetRecords } from './mappers/exercisesDatasetMapper';
import { mapFreeExerciseDbRecords } from './mappers/freeExerciseDbMapper';

const FREE_EXERCISE_DB_MEDIA_BASE =
  'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises';
const EXERCISES_DATASET_MEDIA_BASE =
  'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main';

export const DATASET_CONFIGS: Record<ExerciseDatasetId, DatasetConfig> = {
  [EXERCISE_DATASETS.freeExerciseDb]: {
    id: EXERCISE_DATASETS.freeExerciseDb,
    remoteUrl:
      'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json',
    mediaBase: FREE_EXERCISE_DB_MEDIA_BASE,
    mapRecords: (records) => mapFreeExerciseDbRecords(records, FREE_EXERCISE_DB_MEDIA_BASE),
  },
  [EXERCISE_DATASETS.exercisesDataset]: {
    id: EXERCISE_DATASETS.exercisesDataset,
    remoteUrl:
      'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/data/exercises.json',
    mediaBase: EXERCISES_DATASET_MEDIA_BASE,
    mapRecords: (records) => mapExercisesDatasetRecords(records, EXERCISES_DATASET_MEDIA_BASE),
  },
};

export function getDatasetConfig(datasetId: ExerciseDatasetId): DatasetConfig {
  return DATASET_CONFIGS[datasetId];
}
