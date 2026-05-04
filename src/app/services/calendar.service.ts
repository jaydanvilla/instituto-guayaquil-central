import { Injectable } from '@angular/core';
import { Class } from '../models/class.model';

@Injectable({
  providedIn: 'root',
})
export class CalendarService {
  getGoogleCalendarLink(classItem: Class): string {
    const startDate = this.getDateForClass(classItem);
    const endDate = new Date(startDate);
    endDate.setHours(endDate.getHours() + 1);

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `[IGC] ${classItem.name}`,
      dates: `${this.formatDateForGoogle(startDate)}/${this.formatDateForGoogle(endDate)}`,
      details: `Instructor: ${classItem.instructor}\nUbicación: ${classItem.location}\nModalidad: ${classItem.modality}\n\nInstituto Guayaquil Central - Año Lectivo 2026`,
      location: classItem.location,
      ctz: 'America/Guayaquil',
    });

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  getQRDataForClass(classItem: Class): string {
    const googleLink = this.getGoogleCalendarLink(classItem);

    // Versión CORTA del texto (para que quepa en el QR)
    return `${classItem.name}
${classItem.day} ${classItem.time}
${classItem.instructor}
${classItem.location}

Agenda: ${googleLink}`;
  }

  private getDateForClass(classItem: Class): Date {
    const date = new Date();
    const today = new Date();
    const dayMap: { [key: string]: number } = {
      Lunes: 1,
      Martes: 2,
      Miércoles: 3,
      Miercoles: 3,
      Jueves: 4,
      Viernes: 5,
      Sábado: 6,
      Sabado: 6,
    };

    let targetDay = dayMap[classItem.day];
    if (!targetDay) targetDay = 2;

    let currentDay = today.getDay();
    let daysToAdd = targetDay - currentDay;
    if (daysToAdd < 0) daysToAdd += 7;

    date.setDate(today.getDate() + daysToAdd);

    const timeMatch = classItem.time.match(/(\d+):(\d+)/);
    if (timeMatch) {
      let hour = parseInt(timeMatch[1]);
      const minute = parseInt(timeMatch[2]);

      if (classItem.time.includes('PM') && hour !== 12) hour += 12;
      if (classItem.time.includes('AM') && hour === 12) hour = 0;

      date.setHours(hour, minute, 0, 0);
    } else {
      date.setHours(19, 0, 0, 0);
    }

    return date;
  }

  private formatDateForGoogle(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return `${year}${month}${day}T${hours}${minutes}${seconds}`;
  }
}
