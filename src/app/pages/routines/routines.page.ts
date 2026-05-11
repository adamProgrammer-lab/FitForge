import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonBadge,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-routines',
  standalone: true,
  imports: [
    NgFor,
    RouterLink,
    IonBadge,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
  ],
  templateUrl: './routines.page.html',
  styleUrls: ['./routines.page.scss'],
})
export class RoutinesPage {
  readonly routines = [
    { id: 1, name: 'Push Pull Legs', days: 'Lun · Mié · Vie', exercises: 5 },
    { id: 2, name: 'Full Body', days: 'Mar · Jue', exercises: 6 },
    { id: 3, name: 'Upper Strength', days: 'Sáb', exercises: 4 },
  ];
}
