import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Class } from '../../models/class.model';
import { CalendarService } from '../../services/calendar.service';

@Component({
  selector: 'app-class-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './class-modal.component.html',
  styleUrls: ['./class-modal.component.css']
})
export class ClassModalComponent {
  @Input() class: Class | null = null;
  @Input() isOpen: boolean = false;
  @Output() close = new EventEmitter<void>();

  constructor(private calendarService: CalendarService) {}

  onClose() {
    this.close.emit();
  }

  onBackdropClick(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }

  openCalendar() {
    if (this.class) {
      const calendarLink = this.calendarService.getGoogleCalendarLink(this.class);
      window.open(calendarLink, '_blank');
    }
  }

  shareClass() {
    if (this.class) {
      const text = `📚 Clase: ${this.class.name}\n📅 Día: ${this.class.day}\n⏰ Hora: ${this.class.time}\n👨‍🏫 Instructor: ${this.class.instructor}\n📍 Ubicación: ${this.class.location}`;
      
      if (navigator.share) {
        // Dispositivos móviles
        navigator.share({
          title: this.class.name,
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

  private fallbackShare(text: string) {
    navigator.clipboard.writeText(text);
    alert('✅ Información de la clase copiada al portapapeles');
  }

  contactInstructor(event: Event) {
    event.preventDefault();
    if (this.class) {
      const message = `Hola, estoy interesado en la clase "${this.class.name}" del Instituto Guayaquil Central. ¿Podría darme más información?`;
      // Simular contacto (en producción sería WhatsApp o email)
      alert(`📱 Contacto con ${this.class.instructor}\n\nMensaje sugerido:\n${message}`);
    }
  }
}