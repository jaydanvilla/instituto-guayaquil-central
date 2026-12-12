import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Class } from '../../models/class.model';

/**
 * Tarjeta de presentación de un curso.
 *
 * Muestra la información resumida del curso y expone una acción para
 * que el componente padre abra el detalle en un modal.
 */
@Component({
  selector: 'app-class-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './class-card.component.html',
  styleUrls: ['./class-card.component.css']
})
export class ClassCardComponent {
  /** Curso a renderizar en la tarjeta. */
  @Input() class!: Class;

  /** Emite el curso seleccionado cuando el usuario solicita ver más detalles. */
  @Output() viewDetails = new EventEmitter<Class>();

  /**
   * Devuelve las clases de Tailwind para el color del badge según el tipo de curso.
   *
   * @returns Clases CSS correspondientes al tipo de curso.
   */
  getTypeBadgeColor(): string {
    switch (this.class.tipoCurso) {
      case 'Fundamental':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'Complementario':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'Nuevo':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  }

  /**
   * Devuelve un ícono SVG según la modalidad del curso.
   *
   * Se usa SVG inline en lugar de emojis para mantener consistencia visual.
   *
   * @returns Markup SVG representativo de la modalidad.
   */
  getModalityIcon(): string {
    switch (this.class.modalidad) {
      case 'Presencial':
        // Icono de edificio/ubicación.
        return `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>`;
      case 'Híbrida':
        // Icono de computadora.
        return `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>`;
      case 'Via Zoom':
      case 'Zoom':
        // Icono de cámara de video.
        return `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>`;
      default:
        // Icono de ubicación por defecto.
        return `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>`;
    }
  }

  /**
   * Notifica al componente padre que el usuario desea ver el detalle del curso.
   */
  onViewDetails(): void {
    this.viewDetails.emit(this.class);
  }
}
