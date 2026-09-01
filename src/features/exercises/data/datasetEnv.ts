export const EXERCISE_DATASETS = {
  freeExerciseDb: 'free-exercise-db',
  exercisesDataset: 'exercises-dataset',
} as const;

export type ExerciseDatasetId = (typeof EXERCISE_DATASETS)[keyof typeof EXERCISE_DATASETS];

// Expo inlinea process.env.EXPO_PUBLIC_* en tiempo de bundle. Hay que leer la
// variable con notación de punto; si no está definida, se usa el dataset original.
export function getActiveExerciseDatasetId(): ExerciseDatasetId {
  return process.env.EXPO_PUBLIC_EXERCISE_DATASET === EXERCISE_DATASETS.exercisesDataset
    ? EXERCISE_DATASETS.exercisesDataset
    : EXERCISE_DATASETS.freeExerciseDb;
}
