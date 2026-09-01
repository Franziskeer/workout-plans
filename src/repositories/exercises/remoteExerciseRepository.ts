import type { Exercise } from '../../models/exercise';
import type { DatasetConfig, ExerciseRepository, RepositoryStatus } from './types';
import { fetchRemoteRecords } from './sources/remoteSource';

export class RemoteExerciseRepository implements ExerciseRepository {
  readonly datasetId: DatasetConfig['id'];
  status: RepositoryStatus = 'idle';
  error: string | null = null;

  private exercises: Exercise[] = [];
  private byId = new Map<string, Exercise>();

  constructor(private readonly config: DatasetConfig) {
    this.datasetId = config.id;
  }

  async initialize(): Promise<void> {
    if (this.status === 'ready') {
      return;
    }

    this.status = 'loading';
    this.error = null;

    try {
      const records = await fetchRemoteRecords(this.config.remoteUrl);
      this.exercises = this.config.mapRecords(records);
      this.byId = new Map(this.exercises.map((exercise) => [exercise.id, exercise]));
      this.status = 'ready';
    } catch (cause) {
      this.status = 'error';
      this.error = cause instanceof Error ? cause.message : 'Error al cargar ejercicios';
      this.exercises = [];
      this.byId.clear();
    }
  }

  getAll(): Exercise[] {
    return this.exercises;
  }

  getById(id: string): Exercise | undefined {
    return this.byId.get(id);
  }
}
