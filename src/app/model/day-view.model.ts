interface DayView {
  date: Date;
  booked: number;
  total: number;
  isPast: boolean;
  isToday: boolean;
  isHoliday: boolean;
  holidayName?: string | null;
  isSunday: boolean;
  isSaturday: boolean;
}