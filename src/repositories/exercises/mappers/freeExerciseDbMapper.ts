import type { Exercise, ExerciseCategory, ExerciseLevel } from '../../../models/exercise';

const FREE_EXERCISE_DB_URL = 'https://github.com/yuhonas/free-exercise-db';

type FreeExerciseDbRecord = {
  id: string;
  name: string;
  category: string;
  level: string;
  equipment: string;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  instructions: string[];
  images: string[];
};

const CATEGORY_LABELS: Record<string, ExerciseCategory> = {
  strength: 'Fuerza',
  stretching: 'Movilidad',
  plyometrics: 'Pliometría',
  powerlifting: 'Powerlifting',
  'olympic weightlifting': 'Halterofilia',
  strongman: 'Strongman',
  cardio: 'Cardio',
};

const LEVEL_LABELS: Record<string, ExerciseLevel> = {
  beginner: 'Principiante',
  intermediate: 'Intermedio',
  expert: 'Avanzado',
};

function formatMuscles(primary: string[], secondary: string[]): string {
  const primaryLabel = primary.join(', ');
  if (secondary.length === 0) {
    return primaryLabel;
  }
  return `${primaryLabel} (secondary: ${secondary.join(', ')})`;
}

export function mapFreeExerciseDbRecords(
  records: unknown[],
  mediaBase: string,
): Exercise[] {
  return (records as FreeExerciseDbRecord[]).map((record) => {
    const category = CATEGORY_LABELS[record.category] ?? 'Fuerza';
    const level = LEVEL_LABELS[record.level] ?? 'Intermedio';
    const focus = formatMuscles(record.primaryMuscles, record.secondaryMuscles);
    const isCardio = record.category === 'cardio';
    const isBodyweight = record.equipment === 'body only';
    const [firstImage, secondImage] = record.images;

    return {
      id: record.id,
      name: record.name,
      category,
      level,
      equipment: record.equipment,
      description: `${category} exercise targeting ${focus}.`,
      focus,
      goal: isCardio
        ? 'Improve cardiovascular endurance.'
        : 'Build strength and control in the target muscles.',
      instructions: record.instructions,
      sets: isCardio ? '1-3 sets' : '3 sets',
      reps: isCardio ? 'As prescribed' : '8-12 reps',
      weight: isBodyweight ? 'No weight' : 'Moderate weight',
      caution: 'Maintain control and stop if you feel joint pain.',
      source: 'Free Exercise DB (public domain)',
      thumbnailUrl: firstImage ? `${mediaBase}/${firstImage}` : undefined,
      detailImageUrl: secondImage ? `${mediaBase}/${secondImage}` : undefined,
      mediaCredit: 'Images: Free Exercise DB (public domain)',
      mediaCreditUrl: FREE_EXERCISE_DB_URL,
    };
  });
}
