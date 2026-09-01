export type ExerciseCategory =
  | 'Fuerza'
  | 'Cardio'
  | 'Movilidad'
  | 'Pliometría'
  | 'Powerlifting'
  | 'Halterofilia'
  | 'Strongman'
  | 'Pecho'
  | 'Espalda'
  | 'Core'
  | 'Brazos'
  | 'Antebrazos'
  | 'Piernas'
  | 'Pantorrillas'
  | 'Hombros'
  | 'Cuello';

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
  thumbnailUrl?: string;
  detailImageUrl?: string;
  animationUrl?: string;
  mediaCredit?: string;
  mediaCreditUrl?: string;
};
