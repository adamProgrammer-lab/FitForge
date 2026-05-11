import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';
import { IonCard, IonCardContent, IonCardHeader, IonCardTitle } from '@ionic/angular/standalone';
import { ProgressPoint } from '../../models/workout.model';

@Component({
  selector: 'app-progress-chart',
  standalone: true,
  imports: [NgFor, IonCard, IonCardContent, IonCardHeader, IonCardTitle],
  templateUrl: './progress-chart.component.html',
  styleUrls: ['./progress-chart.component.scss'],
})
export class ProgressChartComponent {
  @Input() title = 'Progress chart';
  @Input() subtitle = '';
  @Input() points: ProgressPoint[] = [];

  /** Escala las barras para dibujar una vista previa clara del progreso. */
  get maxValue(): number {
    return Math.max(...this.points.map((point) => point.value), 1);
  }
}
