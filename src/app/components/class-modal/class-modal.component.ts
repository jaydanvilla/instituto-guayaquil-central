import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Class } from '../../models/class.model';
import { CalendarService } from '../../services/calendar.service';

/**
 * Modal de detalle de un curso.
 *
 * Presenta la información completa del curso seleccionado y ofrece acciones
 * para agregarlo al calendario, compartirlo o contactar al instructor.
 */
@Component({
  selector: 'app-class-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './class-modal.component.html',
  styleUrls: ['./class-modal.component.css']
})
export class ClassModalComponent {
  /** Curso seleccionado cuya información se muestra en el modal. */
  @Input() class: Class | null = null;

  /** Controla la visibilidad del modal. */
  @Input() isOpen: boolean = false;

  /** Emite un evento cuando el usuario solicita cerrar el modal. */
  @Output() close = new EventEmitter<void>();

  /**
   * @param calendarService Servicio encargado de generar enlaces de calendario.
   */
  constructor(private calendarService: CalendarService) {}

  /**
   * Emite el evento de cierre del modal.
   */
  onClose(): void {
    this.close.emit();
  }

  /**
   * Cierra el modal cuando el clic ocurre sobre el fondo (backdrop).
   *
   * @param event Evento de clic del mouse.
   */
  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }

  /**
   * Abre Google Calendar con los datos del curso seleccionado.
   */
  openCalendar(): void {
    if (this.class) {
      const calendarLink = this.calendarService.getGoogleCalendarLink(this.class);
      window.open(calendarLink, '_blank');
    }
  }

  /**
   * Comparte la información del curso usando la Web Share API cuando está disponible.
   * Si no, usa un mecanismo de copia al portapapeles como respaldo.
   */
  shareClass(): void {
    if (this.class) {
      const text = `Clase: ${this.class.nombre}\nDia: ${this.class.dia}\nHora: ${this.class.horaInicio}\nInstructor: ${this.class.instructor}\nUbicacion: ${this.class.ubicacion}`;

      if (navigator.share) {
        navigator.share({
          title: this.class.nombre,
          text: text,
          url: window.location.href
        }).catch(() => {
          this.fallbackShare(text);
        });
      } else {
        this.fallbackShare(text);
      }
    }
  }

  /**
   * Copia al portapapeles un texto con la información del curso.
   *
   * @param text Texto a copiar.
   */
  private fallbackShare(text: string): void {
    navigator.clipboard.writeText(text);
    alert('Informacion de la clase copiada al portapapeles');
  }

  /**
   * Muestra un mensaje de contacto sugerido para el instructor del curso.
   *
   * @param event Evento del clic para evitar la navegación por defecto del enlace.
   */
  contactInstructor(event: Event): void {
    event.preventDefault();
    if (this.class) {
      const message = `Hola, estoy interesado en la clase "${this.class.nombre}" del Instituto Guayaquil Central. Podria darme mas informacion?`;
      alert(`Contacto con ${this.class.instructor}\n\nMensaje sugerido:\n${message}`);
    }
  }

  /**
   * Calcula y formatea la duración del curso a partir de horaInicio y horaFin.
   *
   * @returns Texto legible con la duración, o cadena vacía si no se puede calcular.
   */
  getDurationLabel(): string {
    if (!this.class?.horaInicio || !this.class?.horaFin) {
      return '';
    }

    const startMinutes = this.parseTimeToMinutes(this.class.horaInicio);
    const endMinutes = this.parseTimeToMinutes(this.class.horaFin);

    if (startMinutes === null || endMinutes === null) {
      return '';
    }

    let diffMinutes = endMinutes - startMinutes;
    if (diffMinutes <= 0) {
      diffMinutes += 24 * 60;
    }

    if (diffMinutes % 60 === 0) {
      const hours = diffMinutes / 60;
      return `Duracion: ${hours} ${hours === 1 ? 'hora' : 'horas'}`;
    }

    const hours = Math.floor(diffMinutes / 60);
    const minutes = diffMinutes % 60;
    if (hours === 0) {
      return `Duracion: ${minutes} minutos`;
    }

    const hoursLabel = `${hours} ${hours === 1 ? 'hora' : 'horas'}`;
    const minutesLabel = `${minutes} ${minutes === 1 ? 'minuto' : 'minutos'}`;
    return `Duracion: ${hoursLabel} ${minutesLabel}`;
  }

  /**
   * Convierte una hora en formato HH:mm o HH:mm:ss a minutos desde medianoche.
   *
   * @param time Hora en formato de texto.
   * @returns Minutos totales, o null si el formato no es válido.
   */
  private parseTimeToMinutes(time: string): number | null {
    const match = time.match(/^(\d{1,2}):(\d{2})/);
    if (!match) {
      return null;
    }

    const hours = Number(match[1]);
    const minutes = Number(match[2]);
    if (Number.isNaN(hours) || Number.isNaN(minutes) || hours > 23 || minutes > 59) {
      return null;
    }

    return hours * 60 + minutes;
  }
}
