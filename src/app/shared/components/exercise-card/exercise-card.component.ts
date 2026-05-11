import { Component, Input } from '@angular/core';
import { IonBadge, IonCard, IonCardContent } from '@ionic/angular/standalone';
import { Exercise } from '../../models/exercise.model';

@Component({
  selector: 'app-exercise-card',
  standalone: true,
  imports: [IonBadge, IonCard, IonCardContent],
  templateUrl: './exercise-card.component.html',
  styleUrls: ['./exercise-card.component.scss'],
})
export class ExerciseCardComponent {
  @Input({ required: true }) exercise!: Exercise;
}
