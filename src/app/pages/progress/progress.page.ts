import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonCard,
  IonCardContent,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonRow,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { ProgressChartComponent } from '../../shared/components/progress-chart/progress-chart.component';
import { ProgressPoint } from '../../shared/models/workout.model';

@Component({
  selector: 'app-progress',
  standalone: true,
  imports: [
    FormsModule,
    IonCard,
    IonCardContent,
    IonCol,
    IonContent,
    IonGrid,
    IonHeader,
    IonRow,
    IonSelect,
    IonSelectOption,
    IonTitle,
    IonToolbar,
    ProgressChartComponent,
  ],
  templateUrl: './progress.page.html',
  styleUrls: ['./progress.page.scss'],
})
export class ProgressPage {
  period = '1m';
  exercise = 'press-banca';

  readonly weeklyVolume: ProgressPoint[] = [
    { label: 'W1', value: 3200 },
    { label: 'W2', value: 4100 },
    { label: 'W3', value: 4600 },
    { label: 'W4', value: 5200 },
  ];

  readonly benchProgress: ProgressPoint[] = [
    { label: 'Ene', value: 80 },
    { label: 'Feb', value: 85 },
    { label: 'Mar', value: 90 },
    { label: 'Abr', value: 95 },
    { label: 'May', value: 100 },
  ];
}
