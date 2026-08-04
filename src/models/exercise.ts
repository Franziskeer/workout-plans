export type ExerciseCategory =
  | 'Fuerza'
  | 'Cardio'
  | 'Movilidad'
  | 'Pliometría'
  | 'Powerlifting'
  | 'Halterofilia'
  | 'Strongman';

export type ExerciseLevel = 'Principiante' | 'Intermedio' | 'Avanzado';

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

export const LEVEL_COLORS: Record<ExerciseLevel, { background: string; text: string }> = {
  Principiante: { background: '#dcfce7', text: '#15803d' },
  Intermedio: { background: '#fef3c7', text: '#b45309' },
  Avanzado: { background: '#fee2e2', text: '#b91c1c' },
};
