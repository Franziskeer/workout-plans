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
