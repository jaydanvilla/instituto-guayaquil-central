import { Injectable } from '@angular/core';
import { Class } from '../models/class.model';

/**
 * Servicio utilitario para generar enlaces y textos de calendario
 * a partir de la información de un curso.
 */
@Injectable({
  providedIn: 'root',
})
export class CalendarService {
  /**
   * Genera un enlace de Google Calendar con los datos del curso.
   *
   * @param classItem Curso del que se generará el evento.
   * @returns URL lista para abrir en Google Calendar.
   */
  getGoogleCalendarLink(classItem: Class): string {
    const startDate = this.getDateForClass(classItem);
    const endDate = this.getEndDateForClass(classItem, startDate);

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `[IGC] ${classItem.nombre}`,
      dates: `${this.formatDateForGoogle(startDate)}/${this.formatDateForGoogle(endDate)}`,
      details: `Instructor: ${classItem.instructor}\nUbicacion: ${classItem.ubicacion}\nModalidad: ${classItem.modalidad}\n\nInstituto Guayaquil Central - Ano Lectivo 2026`,
      location: classItem.ubicacion,
      ctz: 'America/Guayaquil',
    });

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  /**
   * Genera un texto corto con los datos del curso (util para codigos QR).
   *
   * @param classItem Curso del que se generará el texto.
   * @returns Texto plano con resumen del curso y enlace al calendario.
   */
  getQRDataForClass(classItem: Class): string {
    const googleLink = this.getGoogleCalendarLink(classItem);

    return `${classItem.nombre}
${classItem.dia} ${classItem.horaInicio}
${classItem.instructor}
${classItem.ubicacion}

Agenda: ${googleLink}`;
  }

  /**
   * Calcula la fecha/hora de inicio de la próxima ocurrencia del curso.
   *
   * @param classItem Curso con día y hora de inicio.
   * @returns Fecha de inicio calculada.
   */
  private getDateForClass(classItem: Class): Date {
    const date = new Date();
    const today = new Date();

    // Mapeo de días para saber a qué número de día de la semana corresponde.
    const dayMap: { [key: string]: number } = {
      Lunes: 1,
      Martes: 2,
      Miercoles: 3,
      Miércoles: 3,
      Jueves: 4,
      Viernes: 5,
      Sabado: 6,
      Sábado: 6,
    };

    let targetDay = dayMap[classItem.dia];
    if (!targetDay) targetDay = 2; // Por defecto: Martes

    const currentDay = today.getDay();
    let daysToAdd = targetDay - currentDay;
    if (daysToAdd < 0) daysToAdd += 7; // Si el día ya pasó esta semana, se agenda para la próxima.

    date.setDate(today.getDate() + daysToAdd);

    // Parseo de hora de inicio (formato "HH:mm" o "HH:mm:ss").
    const timeMatch = classItem.horaInicio.match(/(\d+):(\d+)/);
    if (timeMatch) {
      let hour = parseInt(timeMatch[1], 10);
      const minute = parseInt(timeMatch[2], 10);

      if (classItem.horaInicio.includes('PM') && hour !== 12) hour += 12;
      if (classItem.horaInicio.includes('AM') && hour === 12) hour = 0;

      date.setHours(hour, minute, 0, 0);
    } else {
      date.setHours(19, 0, 0, 0); // Por defecto: 19:00
    }

    return date;
  }

  /**
   * Calcula la fecha/hora de fin del curso usando horaFin cuando está disponible.
   * Si no hay horaFin válida, usa una duración por defecto de 1 hora.
   *
   * @param classItem Curso con hora de fin.
   * @param startDate Fecha de inicio previamente calculada.
   * @returns Fecha de fin para el evento.
   */
  private getEndDateForClass(classItem: Class, startDate: Date): Date {
    const endDate = new Date(startDate);
    const endMatch = classItem.horaFin?.match(/(\d+):(\d+)/);

    if (endMatch) {
      let hour = parseInt(endMatch[1], 10);
      const minute = parseInt(endMatch[2], 10);

      if (classItem.horaFin.includes('PM') && hour !== 12) hour += 12;
      if (classItem.horaFin.includes('AM') && hour === 12) hour = 0;

      endDate.setHours(hour, minute, 0, 0);

      // Si la hora de fin es menor o igual, se asume que cruza medianoche.
      if (endDate <= startDate) {
        endDate.setDate(endDate.getDate() + 1);
      }

      return endDate;
    }

    endDate.setHours(endDate.getHours() + 1);
    return endDate;
  }

  /**
   * Formatea una fecha al formato esperado por Google Calendar (YYYYMMDDTHHmmss).
   *
   * @param date Fecha a formatear.
   * @returns Fecha formateada para el parámetro `dates`.
   */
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
