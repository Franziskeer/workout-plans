export type PlanLevel = 'Principiante' | 'Intermedio' | 'Avanzado';

export type PlanExercise = {
  exerciseId: string;
  sets: string;
  reps: string;
};

export type PlanDay = {
  name: string;
  focus: string;
  exercises: PlanExercise[];
};

export type Plan = {
  id: string;
  name: string;
  description: string;
  level: PlanLevel;
  days: PlanDay[];
};
