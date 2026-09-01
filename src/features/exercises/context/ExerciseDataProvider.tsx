import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  createExerciseRepositories,
  initializeExerciseRepositories,
} from '../data/factory';
import type { ExerciseRepositories } from '../data/exerciseRepositoryUtils';
import { collectRepositoryErrors } from '../data/exerciseRepositoryUtils';

type ExerciseDataContextValue = {
  repositories: ExerciseRepositories;
  isReady: boolean;
  isLoading: boolean;
  error: string | null;
  retry: () => void;
};

const ExerciseDataContext = createContext<ExerciseDataContextValue | null>(null);

export function ExerciseDataProvider({ children }: { children: ReactNode }) {
  const repositories = useMemo(() => createExerciseRepositories(), []);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setIsLoading(true);
      setError(null);
      await initializeExerciseRepositories(repositories);

      if (cancelled) {
        return;
      }

      const repositoryErrors = collectRepositoryErrors(repositories);

      if (repositoryErrors.length > 0) {
        setError(repositoryErrors.join(' · '));
      }

      setIsLoading(false);
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [repositories, attempt]);

  const value: ExerciseDataContextValue = {
    repositories,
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
