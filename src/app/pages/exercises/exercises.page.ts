import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { ExerciseCardComponent } from '../../shared/components/exercise-card/exercise-card.component';
import { Exercise } from '../../shared/models/exercise.model';

@Component({
  selector: 'app-exercises',
  standalone: true,
  imports: [NgFor, IonContent, IonHeader, IonTitle, IonToolbar, ExerciseCardComponent],
  templateUrl: './exercises.page.html',
  styleUrls: ['./exercises.page.scss'],
})
export class ExercisesPage {
  readonly exercises: Exercise[] = [
    {
      id: 1,
      name: 'Press de banca',
      muscleGroup: 'Pecho',
      equipment: 'Barra',
      difficulty: 'avanzado',
    },
    {
      id: 2,
      name: 'Dominadas pronas',
      muscleGroup: 'Espalda',
      equipment: 'Peso corporal',
      difficulty: 'intermedio',
    },
    {
      id: 3,
      name: 'Sentadilla trasera',
      muscleGroup: 'Piernas',
      equipment: 'Barra',
      difficulty: 'avanzado',
    },
    {
      id: 4,
      name: 'Curl con mancuerna',
      muscleGroup: 'Bíceps',
      equipment: 'Mancuernas',
      difficulty: 'facil',
    },
  ];
}
