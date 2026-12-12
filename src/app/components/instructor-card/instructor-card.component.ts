import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Class } from '../../models/class.model';

@Component({
  selector: 'app-instructor-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './instructor-card.component.html',
  styleUrls: ['./instructor-card.component.css']
})
export class InstructorCardComponent {
  @Input() instructorName: string = '';
  @Input() photoUrl: string | null = null;
  @Input() coursesCount: number = 0;
  @Input() locations: string[] = [];
  @Input() modalities: string[] = [];
  @Input() courses: Class[] = [];

  showDetails: boolean = false;

  toggleDetails() {
    this.showDetails = !this.showDetails;
  }

  getInitials(): string {
    return this.instructorName
      .split(' ')
      .map(n => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  }
}