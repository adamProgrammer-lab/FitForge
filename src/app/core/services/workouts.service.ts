import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ProgressStats, WorkoutSession } from '../../shared/models/workout.model';

@Injectable({ providedIn: 'root' })
export class WorkoutsService {
  private readonly http = inject(HttpClient);
  private readonly sessionsUrl = `${environment.apiUrl}/sessions`;
  private readonly statsUrl = `${environment.apiUrl}/stats/progress`;

  /** Obtiene el historial de sesiones de entrenamiento del usuario. */
  getSessions(): Observable<WorkoutSession[]> {
    return this.http.get<WorkoutSession[]>(this.sessionsUrl);
  }

  /** Recupera las estadisticas de progreso agregadas del usuario. */
  getProgress(): Observable<ProgressStats> {
    return this.http.get<ProgressStats>(this.statsUrl);
  }
}
