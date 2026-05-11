import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  IonAvatar,
  IonButton,
  IonCard,
  IonCardContent,
  IonChip,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonSearchbar,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    FormsModule,
    NgFor,
    RouterLink,
    IonAvatar,
    IonButton,
    IonCard,
    IonCardContent,
    IonChip,
    IonContent,
    IonHeader,
    IonItem,
    IonLabel,
    IonList,
    IonSearchbar,
    IonSelect,
    IonSelectOption,
    IonTitle,
    IonToolbar,
  ],
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage {
  search = '';
  muscleGroup = 'pecho';
  readonly exerciseLibrary = [
    { name: 'Press de banca', meta: 'Pecho · Barra · Avanzado' },
    { name: 'Press inclinado', meta: 'Pecho · Barra · Intermedio' },
    { name: 'Aperturas con mancuernas', meta: 'Pecho · Mancuernas · Fácil' },
  ];
}
