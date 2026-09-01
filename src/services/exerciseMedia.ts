import type { Exercise } from '../models/exercise';

export type ExerciseMediaItem = {
  uri: string;
  label: string;
};

export type ExerciseMedia = {
  items: ExerciseMediaItem[];
  credit: string;
  creditUrl: string;
};

export function getExerciseThumbnail(exercise: Exercise): string {
  return exercise.thumbnailUrl ?? '';
}

export function getExerciseMedia(exercise: Exercise): ExerciseMedia {
  if (exercise.animationUrl) {
    return {
      items: [{ uri: exercise.animationUrl, label: 'Animación' }],
      credit: exercise.mediaCredit ?? '',
      creditUrl: exercise.mediaCreditUrl ?? '',
    };
  }

  const items: ExerciseMediaItem[] = [];

  if (exercise.thumbnailUrl) {
    items.push({ uri: exercise.thumbnailUrl, label: 'Posición inicial' });
  }

  if (exercise.detailImageUrl) {
    items.push({ uri: exercise.detailImageUrl, label: 'Posición final' });
  }

  return {
    items,
    credit: exercise.mediaCredit ?? '',
    creditUrl: exercise.mediaCreditUrl ?? '',
  };
}
