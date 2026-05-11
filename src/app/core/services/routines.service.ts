import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Routine } from '../../shared/models/routine.model';

@Injectable({ providedIn: 'root' })
export class RoutinesService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/routines`;

  /** Carga las rutinas del usuario autenticado. */
  getAll(): Observable<Routine[]> {
    return this.http.get<Routine[]>(this.baseUrl);
  }
}
