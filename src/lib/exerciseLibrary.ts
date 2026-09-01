import { getAllExercises } from '../data/exercises/repository';
import type { Exercise, ExerciseCategory } from '../models/exercise';

export type ExerciseFilters = {
  categories: ReadonlySet<ExerciseCategory>;
  equipment: ReadonlySet<string>;
};

const allExercises = getAllExercises();

export const exercisesByName = [...allExercises].sort((first, second) =>
  first.name.localeCompare(second.name, 'es'),
);

const searchHaystackById = new Map(
  allExercises.map((exercise) => [exercise.id, `${exercise.name} ${exercise.focus}`.toLocaleLowerCase()]),
);

function matchesFilters(
  exercise: Exercise,
  filters: ExerciseFilters,
  normalizedQuery: string,
): boolean {
  if (filters.categories.size > 0 && !filters.categories.has(exercise.category)) {
    return false;
  }

  if (filters.equipment.size > 0 && !filters.equipment.has(exercise.equipment)) {
    return false;
  }

  if (normalizedQuery.length > 0) {
    const haystack = searchHaystackById.get(exercise.id);
    if (!haystack?.includes(normalizedQuery)) {
      return false;
    }
  }

  return true;
}

export function filterExercises(filters: ExerciseFilters, query: string): Exercise[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const hasFilters =
    filters.categories.size > 0 || filters.equipment.size > 0 || normalizedQuery.length > 0;

  if (!hasFilters) {
    return exercisesByName;
  }

  const result: Exercise[] = [];

  for (const exercise of exercisesByName) {
    if (matchesFilters(exercise, filters, normalizedQuery)) {
      result.push(exercise);
    }
  }

  return result;
}

export function countExercises(filters: ExerciseFilters, query: string): number {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const hasFilters =
    filters.categories.size > 0 || filters.equipment.size > 0 || normalizedQuery.length > 0;

  if (!hasFilters) {
    return exercisesByName.length;
  }

  let count = 0;

  for (const exercise of exercisesByName) {
    if (matchesFilters(exercise, filters, normalizedQuery)) {
      count += 1;
    }
  }

  return count;
}

export function buildLibraryIndex(exerciseList: readonly Exercise[]) {
  const categorySet = new Set<ExerciseCategory>();
  const equipmentSet = new Set<string>();

  for (const exercise of exerciseList) {
    categorySet.add(exercise.category);
    equipmentSet.add(exercise.equipment);
  }

  return {
    categories: ['Todas', ...Array.from(categorySet).sort((first, second) => first.localeCompare(second, 'es'))] as const,
    equipmentOptions: Array.from(equipmentSet).sort((first, second) => first.localeCompare(second, 'es')),
  };
}

export const libraryIndex = buildLibraryIndex(allExercises);
