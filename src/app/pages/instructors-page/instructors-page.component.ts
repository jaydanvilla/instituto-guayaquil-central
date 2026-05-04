import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScheduleService } from '../../services/schedule.service';
import { Class } from '../../models/class.model';
import { InstructorCardComponent } from '../../components/instructor-card/instructor-card.component';
import { FormsModule } from '@angular/forms';

interface InstructorInfo {
  name: string;
  courses: Class[];
  locations: string[];
  modalities: string[];
}

@Component({
  selector: 'app-instructors-page',
  standalone: true,
  imports: [CommonModule, FormsModule, InstructorCardComponent],
  templateUrl: './instructors-page.component.html',
  styleUrls: ['./instructors-page.component.css']
})
export class InstructorsPageComponent implements OnInit {
  instructors: InstructorInfo[] = [];
  searchText: string = '';
  filteredInstructors: InstructorInfo[] = [];

  constructor(private scheduleService: ScheduleService) {}

  ngOnInit() {
    this.loadInstructors();
  }

  loadInstructors() {
    const allClasses = this.scheduleService.getAllClasses();
    const instructorMap = new Map<string, InstructorInfo>();

    allClasses.forEach(classItem => {
      if (!instructorMap.has(classItem.instructor)) {
        instructorMap.set(classItem.instructor, {
          name: classItem.instructor,
          courses: [],
          locations: [],
          modalities: []
        });
      }

      const instructor = instructorMap.get(classItem.instructor)!;
      instructor.courses.push(classItem);
      
      if (!instructor.locations.includes(classItem.location)) {
        instructor.locations.push(classItem.location);
      }
      
      if (!instructor.modalities.includes(classItem.modality)) {
        instructor.modalities.push(classItem.modality);
      }
    });

    this.instructors = Array.from(instructorMap.values());
    this.filteredInstructors = [...this.instructors];
  }

  onSearchChange() {
    if (!this.searchText.trim()) {
      this.filteredInstructors = [...this.instructors];
      return;
    }

    const searchLower = this.searchText.toLowerCase();
    this.filteredInstructors = this.instructors.filter(instructor =>
      instructor.name.toLowerCase().includes(searchLower) ||
      instructor.courses.some(course => 
        course.name.toLowerCase().includes(searchLower) ||
        course.location.toLowerCase().includes(searchLower)
      )
    );
  }

  getTotalClasses(): number {
    return this.instructors.reduce((sum, inst) => sum + inst.courses.length, 0);
  }
}