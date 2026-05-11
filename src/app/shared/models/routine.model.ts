import { Exercise } from './exercise.model';

export interface RoutineExercise {
  id?: number;
  routineId?: number;
  exerciseId: number;
  sets: number;
  reps: number;
  restSeconds: number;
  order: number;
  exercise?: Exercise;
}

export interface Routine {
  id: number;
  userId: number;
  name: string;
  description?: string;
  daysOfWeek?: string[];
  createdAt?: string;
  exercises: RoutineExercise[];
}
