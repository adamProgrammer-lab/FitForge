export type ExerciseDifficulty = 'facil' | 'intermedio' | 'avanzado';

export interface Exercise {
  id: number;
  name: string;
  muscleGroup: string;
  equipment?: string;
  difficulty: ExerciseDifficulty;
  description?: string;
  videoUrl?: string;
  imageUrl?: string;
}
