import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Helper } from '../utils/helper';
import { DayCard } from '../day-card/day-card';


type ViewMode = 'week' | 'month';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, DayCard],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class Dashboard implements OnInit {
  viewMode: ViewMode = 'week';
  days: DayView[] = [];
  weekDays: DayView[] = [];
  currentWeekStart!: Date;

  totalVehicles = 10;

  switchView(mode: ViewMode) {
    this.viewMode = mode;
    if (mode === 'week') {
      this.loadCurrentWeek();
    } else {
      this.generateNext30Days();
    }
  }

  ngOnInit() {
    this.loadCurrentWeek();
  }
  private buildDay(date: Date): DayView {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const d = new Date(date);
    d.setHours(0, 0, 0, 0);

    const dayOfWeek = d.getDay(); // Sun=0

    const holidayName = Helper.getHolidayName(d);

    return {
      date: d,
      booked: Math.floor(Math.random() * 6),
      total: this.totalVehicles,
      isPast: d < today,
      isToday: d.getTime() === today.getTime(),
      isHoliday: !!holidayName,
      holidayName,
      isSunday: dayOfWeek === 0,
      isSaturday: dayOfWeek === 6
    };
  }


  loadCurrentWeek() {
    this.weekDays = [];

    const today = new Date();
    const day = today.getDay(); // Sun=0, Mon=1...
    const diff = day === 0 ? -6 : 1 - day;

    const monday = new Date(today);
    monday.setDate(today.getDate() + diff);
    this.currentWeekStart = monday;

    for (let i = 0; i < 7; i++) {
      const date = new Date(monday);
      date.setDate(monday.getDate() + i);

      this.weekDays.push(this.buildDay(date));
    }
  }
  nextWeek() {
    this.currentWeekStart.setDate(this.currentWeekStart.getDate() + 7);
    this.loadWeekFrom(this.currentWeekStart);
  }

  prevWeek() {
    this.currentWeekStart.setDate(this.currentWeekStart.getDate() - 7);
    this.loadWeekFrom(this.currentWeekStart);
  }

  loadWeekFrom(start: Date) {
    this.weekDays = [];

    for (let i = 0; i < 7; i++) {
      const date = new Date(start);
      date.setDate(start.getDate() + i);

      this.weekDays.push(this.buildDay(date));
    }
  }

  generateNext30Days() {
    this.days = [];
    const today = new Date();

    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
console.log(i);
      this.days.push(this.buildDay(date));
    }
  }

  selectDay(day: DayView) {
    console.log('Selected day:', day);
    // later open dialog / side panel
  }
}

