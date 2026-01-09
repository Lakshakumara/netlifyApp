import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-day-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './day-card.html',
  styleUrls: ['./day-card.scss']
})
export class DayCard {
  @Input() day!: DayView;
  @Input() disabled = false;
}
