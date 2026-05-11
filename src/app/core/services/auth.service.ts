import { Injectable, inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Storage } from '@ionic/storage-angular';
import { User } from '../../shared/models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly storage = inject(Storage);
  private readonly tokenKey = 'fitforge_token';
  private readonly userKey = 'fitforge_user';
  private readonly currentUserSubject = new BehaviorSubject<User | null>(null);

  currentUser$ = this.currentUserSubject.asObservable();
  token: string | null = null;

  /** Inicializa Storage y recupera la sesion guardada del usuario. */
  async init(): Promise<void> {
    await this.storage.create();

    this.token = await this.storage.get(this.tokenKey);
    const savedUser = await this.storage.get(this.userKey);

    if (this.token && savedUser) {
      this.currentUserSubject.next(savedUser as User);
    }
  }

  /** Devuelve si hay una sesion activa lista para navegar por la app. */
  isAuthenticated(): boolean {
    return Boolean(this.token);
  }

  /** Permite entrar en modo demo mientras montamos el backend real de auth. */
  async loginDemo(): Promise<void> {
    const demoUser: User = {
      id: 1,
      email: 'demo@fitforge.app',
      name: 'Adam Cazorla',
      fitnessLevel: 'avanzado',
      yearsTraining: 2,
    };

    this.token = 'fitforge-demo-token';
    await this.storage.set(this.tokenKey, this.token);
    await this.storage.set(this.userKey, demoUser);
    this.currentUserSubject.next(demoUser);
  }

  /** Simula un registro inicial mientras conectamos auth real con JWT. */
  async registerDemo(user: Pick<User, 'email' | 'name' | 'fitnessLevel'>): Promise<void> {
    const registeredUser: User = {
      id: 2,
      ...user,
      yearsTraining: 0,
    };

    this.token = 'fitforge-demo-token';
    await this.storage.set(this.tokenKey, this.token);
    await this.storage.set(this.userKey, registeredUser);
    this.currentUserSubject.next(registeredUser);
  }

  /** Cierra sesion y limpia la informacion local del usuario. */
  async logout(): Promise<void> {
    this.token = null;
    await this.storage.remove(this.tokenKey);
    await this.storage.remove(this.userKey);
    this.currentUserSubject.next(null);
  }
}
