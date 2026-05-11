export interface WorkoutSet {
  id?: number;
  sessionId?: number;
  exerciseId: number;
  exerciseName?: string;
  setNumber: number;
  weight: number;
  reps: number;
  completedAt?: string;
}

export interface WorkoutSession {
  id: number;
  userId: number;
  routineId?: number;
  routineName?: string;
  startedAt: string;
  finishedAt?: string;
  durationMinutes?: number;
  notes?: string;
  sets: WorkoutSet[];
}

export interface ProgressPoint {
  label: string;
  value: number;
}

export interface ProgressStats {
  weeklyVolume: ProgressPoint[];
  bestWeights: ProgressPoint[];
  monthlySummary: {
    workouts: number;
    hours: number;
    totalVolumeKg: number;
  };
}
