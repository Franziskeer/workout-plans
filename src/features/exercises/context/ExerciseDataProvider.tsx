import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  createExerciseRepositories,
  initializeExerciseRepositories,
} from '../data/factory';
import type { ExerciseRepository } from '../data/types';

type ExerciseDataContextValue = {
  libraryRepository: ExerciseRepository;
  planCatalogRepository: ExerciseRepository;
  isReady: boolean;
  isLoading: boolean;
  error: string | null;
  retry: () => void;
};

const ExerciseDataContext = createContext<ExerciseDataContextValue | null>(null);

export function ExerciseDataProvider({ children }: { children: ReactNode }) {
  const { libraryRepository, planCatalogRepository } = useMemo(() => createExerciseRepositories(), []);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setIsLoading(true);
      setError(null);
      await initializeExerciseRepositories(libraryRepository, planCatalogRepository);

      if (cancelled) {
        return;
      }

      const libraryError = libraryRepository.error;
      const planCatalogError =
        planCatalogRepository === libraryRepository ? null : planCatalogRepository.error;

      if (libraryError || planCatalogError) {
        setError(libraryError ?? planCatalogError ?? 'Error al cargar ejercicios');
      }

      setIsLoading(false);
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [libraryRepository, planCatalogRepository, attempt]);

  const value: ExerciseDataContextValue = {
    libraryRepository,
    planCatalogRepository,
    isReady: !isLoading && !error,
    isLoading,
    error,
    retry: () => setAttempt((current) => current + 1),
  };

  return <ExerciseDataContext.Provider value={value}>{children}</ExerciseDataContext.Provider>;
}

export function useExerciseDataContext(): ExerciseDataContextValue {
  const context = useContext(ExerciseDataContext);

  if (!context) {
    throw new Error('useExerciseDataContext debe usarse dentro de ExerciseDataProvider');
  }

  return context;
}
