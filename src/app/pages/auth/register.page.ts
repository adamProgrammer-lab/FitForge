import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { AuthService } from '../../core/services/auth.service';
import { FitnessLevel } from '../../shared/models/user.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    IonButton,
    IonContent,
    IonHeader,
    IonInput,
    IonItem,
    IonSelect,
    IonSelectOption,
    IonTitle,
    IonToolbar,
  ],
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
})
export class RegisterPage {
  private readonly authService = inject(AuthService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly router = inject(Router);

  readonly registerForm = this.formBuilder.nonNullable.group({
    name: ['Adam Cazorla', [Validators.required]],
    email: ['adam@fitforge.app', [Validators.required, Validators.email]],
    fitnessLevel: ['avanzado' as FitnessLevel, [Validators.required]],
  });

  /** Crea un perfil demo local y navega al dashboard principal. */
  async createProfile(): Promise<void> {
    const value = this.registerForm.getRawValue();
    await this.authService.registerDemo({
      email: value.email,
      name: value.name,
      fitnessLevel: value.fitnessLevel,
    });

    await this.router.navigateByUrl('/tabs/dashboard');
  }
}
