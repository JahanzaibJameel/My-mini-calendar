// src/app/app.component.ts
import { Component } from '@angular/core';
import { NgFor, NgIf, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms'; // for ngModel

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [NgFor, NgIf, DatePipe, FormsModule],
})
export class AppComponent {
  currentDate = new Date();
  selectedDate: Date | null = null;

  currentMonth = this.currentDate.getMonth();
  currentYear = this.currentDate.getFullYear();

  weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  darkMode = false;

  notes: { [key: string]: string } = {};

  constructor() {
    // Load notes from LocalStorage
    const savedNotes = localStorage.getItem('calendarNotes');
    if (savedNotes) {
      this.notes = JSON.parse(savedNotes);
    }

    // Load theme from LocalStorage
    const savedTheme = localStorage.getItem('calendarTheme');
    if (savedTheme) {
      this.darkMode = savedTheme === 'dark';
    }
  }

  // Returns a Date object for current month/year (used for header display)
  getCurrentMonthDate(): Date {
    return new Date(this.currentYear, this.currentMonth, 1);
  }

  getDaysInMonth(): (number | null)[] {
    const firstDay = new Date(this.currentYear, this.currentMonth, 1).getDay();
    const lastDate = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
    const days: (number | null)[] = [];

    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let i = 1; i <= lastDate; i++) days.push(i);

    return days;
  }

  selectDate(day: number | null) {
    if (!day) return;
    this.selectedDate = new Date(this.currentYear, this.currentMonth, day);
  }

  prevMonth() {
    this.currentMonth--;
    if (this.currentMonth < 0) {
      this.currentMonth = 11;
      this.currentYear--;
    }
  }

  nextMonth() {
    this.currentMonth++;
    if (this.currentMonth > 11) {
      this.currentMonth = 0;
      this.currentYear++;
    }
  }

  getNoteKey(day: number): string {
    return `${this.currentYear}-${this.currentMonth}-${day}`;
  }

  saveNote(day: number, note: string) {
    const key = this.getNoteKey(day);
    this.notes[key] = note;
    localStorage.setItem('calendarNotes', JSON.stringify(this.notes));
  }

  getNote(day: number): string {
    const key = this.getNoteKey(day);
    return this.notes[key] || '';
  }

  toggleTheme() {
    this.darkMode = !this.darkMode;
    localStorage.setItem('calendarTheme', this.darkMode ? 'dark' : 'light');
  }
}
