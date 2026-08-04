import exercisesData from './exercises.json';

export type ExerciseCategory =
  | 'Fuerza'
  | 'Cardio'
  | 'Movilidad'
  | 'Pliometría'
  | 'Powerlifting'
  | 'Halterofilia'
  | 'Strongman';

export type ExerciseLevel = 'Principiante' | 'Intermedio' | 'Avanzado';

export const LEVEL_COLORS: Record<ExerciseLevel, { background: string; text: string }> = {
  Principiante: { background: '#dcfce7', text: '#15803d' },
  Intermedio: { background: '#fef3c7', text: '#b45309' },
  Avanzado: { background: '#fee2e2', text: '#b91c1c' },
};

export type Exercise = {
  id: string;
  name: string;
  category: ExerciseCategory;
  level: ExerciseLevel;
  equipment: string;
  description: string;
  focus: string;
  goal: string;
  instructions: string[];
  sets: string;
  reps: string;
  weight: string;
  caution: string;
  source: string;
};

// 873 ejercicios importados y adaptados a este modelo de datos desde
// Free Exercise DB (dominio público): https://github.com/yuhonas/free-exercise-db
export const exercises: Exercise[] = exercisesData as Exercise[];

const EXERCISE_IMAGE_BASE = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises';

export const EXERCISE_MEDIA_CREDIT = 'Imágenes: Free Exercise DB (dominio público)';

// Cada ejercicio de la base tiene exactamente 2 fotos (posición inicial y final)
// alojadas bajo el mismo identificador que usamos como `id`, así que las URLs
// se construyen dinámicamente en vez de guardarlas en los datos.
export function getExerciseImages(exerciseId: string): string[] {
  return [`${EXERCISE_IMAGE_BASE}/${exerciseId}/0.jpg`, `${EXERCISE_IMAGE_BASE}/${exerciseId}/1.jpg`];
}
