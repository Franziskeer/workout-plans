export const EXERCISE_DATASETS = {
  freeExerciseDb: 'free-exercise-db',
  exercisesDataset: 'exercises-dataset',
} as const;

export type ExerciseDatasetId = (typeof EXERCISE_DATASETS)[keyof typeof EXERCISE_DATASETS];

export const ALL_EXERCISE_DATASET_IDS: ExerciseDatasetId[] = [
  EXERCISE_DATASETS.freeExerciseDb,
  EXERCISE_DATASETS.exercisesDataset,
];
