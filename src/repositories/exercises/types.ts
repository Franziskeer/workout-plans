import type { Exercise } from '../../models/exercise';
import type { ExerciseDatasetId } from './datasetEnv';

export type RepositoryStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface ExerciseRepository {
  readonly datasetId: ExerciseDatasetId;
  readonly status: RepositoryStatus;
  readonly error: string | null;
  initialize(): Promise<void>;
  getAll(): Exercise[];
  getById(id: string): Exercise | undefined;
}

export type ExerciseMapper = (records: unknown[]) => Exercise[];

export type DatasetConfig = {
  id: ExerciseDatasetId;
  remoteUrl: string;
  mediaBase: string;
  mapRecords: ExerciseMapper;
};
