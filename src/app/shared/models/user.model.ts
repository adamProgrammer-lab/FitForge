export type FitnessLevel = 'principiante' | 'intermedio' | 'avanzado';

export interface User {
  id: number;
  email: string;
  name: string;
  fitnessLevel: FitnessLevel;
  yearsTraining?: number;
  createdAt?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
