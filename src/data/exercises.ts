export type ExerciseCategory = 'Movilidad' | 'Fuerza' | 'Cardio';
export type ExerciseLevel = 'Principiante' | 'Intermedio';

export type Exercise = {
  id: string;
  name: string;
  category: ExerciseCategory;
  level: ExerciseLevel;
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

export const exercises: Exercise[] = [
  {
    id: '1',
    name: 'Sentadilla con apoyo',
    category: 'Fuerza',
    level: 'Principiante',
    description: 'Ejercicio básico para piernas, glúteos y estabilidad.',
    focus: 'Piernas y estabilidad',
    goal: 'Mejorar fuerza básica y control corporal.',
    instructions: [
      'Colócate con los pies separados a la anchura de los hombros.',
      'Flexiona rodillas y caderas con el pecho erguido.',
      'Vuelve a la posición inicial sin forzar la espalda.',
    ],
    sets: '3 series',
    reps: '8-10 repeticiones',
    weight: 'Sin peso o con 2-5 kg',
    caution: 'Evita el dolor lumbar y mantén el peso en los talones.',
    source: 'Base de conocimiento inicial',
  },
  {
    id: '2',
    name: 'Puente de glúteo',
    category: 'Fuerza',
    level: 'Principiante',
    description: 'Trabaja glúteos y espalda baja con control.',
    focus: 'Glúteos y core',
    goal: 'Fortalecer glúteos y mejorar postura.',
    instructions: [
      'Túmbate boca arriba con rodillas flexionadas.',
      'Empuja con los pies para elevar la cadera.',
      'Mantén la tensión unos segundos y baja con control.',
    ],
    sets: '3 series',
    reps: '10-12 repeticiones',
    weight: 'Sin peso',
    caution: 'No arquees la espalda ni fuerces el cuello.',
    source: 'Base de conocimiento inicial',
  },
  {
    id: '3',
    name: 'Movilidad de hombros',
    category: 'Movilidad',
    level: 'Principiante',
    description: 'Ayuda a soltar tensión en hombros y cuello.',
    focus: 'Hombros y movilidad articular',
    goal: 'Mejorar rango de movimiento y aliviar rigidez.',
    instructions: [
      'Haz círculos suaves con los hombros.',
      'Sube y baja los brazos con respiración controlada.',
      'Mantén el movimiento lento y cómodo.',
    ],
    sets: '2 series',
    reps: '10 repeticiones por lado',
    weight: 'Sin peso',
    caution: 'Evita movimientos bruscos si hay dolor.',
    source: 'Base de conocimiento inicial',
  },
  {
    id: '4',
    name: 'Caminata rápida',
    category: 'Cardio',
    level: 'Principiante',
    description: 'Ideal para empezar a acumular movimiento diario.',
    focus: 'Resistencia y condición básica',
    goal: 'Mejorar resistencia y crear hábito de movimiento.',
    instructions: [
      'Mantén una postura erguida y respiración constante.',
      'Aumenta el ritmo progresivamente.',
      'Haz pausas si la intensidad te supera.',
    ],
    sets: '1 sesión',
    reps: '20-40 minutos',
    weight: 'Sin peso',
    caution: 'Ajusta el ritmo si sientes sobrecarga o dolor.',
    source: 'Base de conocimiento inicial',
  },
  {
    id: '5',
    name: 'Plancha de rodillas',
    category: 'Fuerza',
    level: 'Principiante',
    description: 'Fortalece el core y mejora la estabilidad del tronco.',
    focus: 'Core y estabilidad',
    goal: 'Desarrollar fuerza básica del abdomen y espalda.',
    instructions: [
      'Apoya rodillas y antebrazos en el suelo.',
      'Mantén el cuerpo en línea recta.',
      'Respira de forma constante y aguanta sin hundir la espalda.',
    ],
    sets: '3 series',
    reps: '15-20 segundos',
    weight: 'Sin peso',
    caution: 'No permitas que la espalda se arquee.',
    source: 'Base de conocimiento inicial',
  },
  {
    id: '6',
    name: 'Remo con banda',
    category: 'Fuerza',
    level: 'Principiante',
    description: 'Ejercicio sencillo para espalda y brazos.',
    focus: 'Espalda y brazos',
    goal: 'Mejorar fuerza de espalda y postura.',
    instructions: [
      'Fija la banda a la altura de los hombros.',
      'Tira de las manos hacia el torso sin encoger los hombros.',
      'Vuelve despacio a la posición inicial.',
    ],
    sets: '3 series',
    reps: '10-12 repeticiones',
    weight: 'Banda ligera',
    caution: 'Evita jalar con la espalda redondeada.',
    source: 'Base de conocimiento inicial',
  },
];
