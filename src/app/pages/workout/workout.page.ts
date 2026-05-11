import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import {
  IonBadge,
  IonButton,
  IonCard,
  IonCardContent,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonProgressBar,
  IonRow,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-workout',
  standalone: true,
  imports: [
    NgFor,
    IonBadge,
    IonButton,
    IonCard,
    IonCardContent,
    IonCol,
    IonContent,
    IonGrid,
    IonHeader,
    IonProgressBar,
    IonRow,
    IonTitle,
    IonToolbar,
  ],
  templateUrl: './workout.page.html',
  styleUrls: ['./workout.page.scss'],
})
export class WorkoutPage {
  readonly sets = [
    { number: 1, weight: 80, reps: 10 },
    { number: 2, weight: 85, reps: 8 },
    { number: 3, weight: 90, reps: 6 },
  ];
}
