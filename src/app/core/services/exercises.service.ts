import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Exercise } from '../../shared/models/exercise.model';

@Injectable({ providedIn: 'root' })
export class ExercisesService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/exercises`;

  /** Obtiene la biblioteca de ejercicios con filtro opcional por grupo muscular. */
  getAll(muscleGroup?: string): Observable<Exercise[]> {
    const params = muscleGroup ? new HttpParams().set('muscleGroup', muscleGroup) : undefined;
    return this.http.get<Exercise[]>(this.baseUrl, { params });
  }
}
