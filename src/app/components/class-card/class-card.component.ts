import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Class } from '../../models/class.model';

@Component({
  selector: 'app-class-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './class-card.component.html',
  styleUrls: ['./class-card.component.css']
})
export class ClassCardComponent {
  @Input() class!: Class;
  @Output() viewDetails = new EventEmitter<Class>();

  getTypeBadgeColor(): string {
    switch (this.class.type) {
      case 'Fundamental':
        return 'bg-blue-100 text-blue-800';
      case 'Complementario':
        return 'bg-green-100 text-green-800';
      case 'Nuevo':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  getModalityIcon(): string {
    switch (this.class.modality) {
      case 'Presencial':
        return '🏛️';
      case 'Híbrida':
        return '💻📚';
      case 'Zoom':
        return '🎥';
      case 'Estaca':
        return '🏢';
      default:
        return '📍';
    }
  }

  onViewDetails() {
    this.viewDetails.emit(this.class);
  }
}