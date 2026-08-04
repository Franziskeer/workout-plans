export type Exercise = {
  id: string;
  name: string;
  category: string;
  description: string;
  level: string;
};

export const exercises: Exercise[] = [
  {
    id: '1',
    name: 'Sentadilla con apoyo',
    category: 'Fuerza',
    description: 'Ejercicio básico para piernas y estabilidad.',
    level: 'Principiante',
  },
  {
    id: '2',
    name: 'Puente de glúteo',
    category: 'Fuerza',
    description: 'Trabaja glúteos y espalda baja con control.',
    level: 'Principiante',
  },
  {
    id: '3',
    name: 'Movilidad de hombros',
    category: 'Movilidad',
    description: 'Ayuda a soltar tensión en hombros y cuello.',
    level: 'Principiante',
  },
  {
    id: '4',
    name: 'Caminata rápida',
    category: 'Cardio',
    description: 'Ideal para empezar a acumular movimiento diario.',
    level: 'Principiante',
  },
];
