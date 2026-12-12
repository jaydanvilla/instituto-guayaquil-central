import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';

import { CatalogService } from '../../services/catalog.service';
import { ScheduleService } from '../../services/schedule.service';
import { InstructorResumen } from '../../models/catalogo.model';
import { Class } from '../../models/class.model';
import { InstructorCardComponent } from '../../components/instructor-card/instructor-card.component';

/**
 * Estructura que consume la tarjeta del instructor.
 *
 * Los cursos y las ubicaciones se calculan a partir de `/api/cursos` para no
 * mostrar datos inventados.
 */
interface InstructorInfo {
  name: string;
  photoUrl: string | null;
  courses: Class[];
  locations: string[];
  modalities: string[];
}

@Component({
  selector: 'app-instructors-page',
  standalone: true,
  imports: [CommonModule, FormsModule, InstructorCardComponent],
  templateUrl: './instructors-page.component.html',
  styleUrls: ['./instructors-page.component.css'],
})
export class InstructorsPageComponent implements OnInit {
  instructors: InstructorInfo[] = [];
  searchText = '';
  filteredInstructors: InstructorInfo[] = [];

  constructor(
    private readonly catalogService: CatalogService,
    private readonly scheduleService: ScheduleService,
    private readonly cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.loadInstructors();
  }

  /**
   * Carga instructores y cursos en paralelo y cruza la información por nombre.
   */
  loadInstructors() {
    forkJoin({
      instructores: this.catalogService.getInstructores(),
      clases: this.scheduleService.getAllClasses(),
    }).subscribe({
      next: ({ instructores, clases }) => {
        this.instructors = instructores.map((instructor) =>
          this.mapearInstructor(instructor, clases),
        );
        this.filteredInstructors = [...this.instructors];

        // Forzamos la detección de cambios en Angular para evitar que la vista quede vacía
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error cargando instructores:', err);
      },
    });
  }

  /**
   * Filtra la lista de instructores según el texto de búsqueda.
   */
  onSearchChange() {
    if (!this.searchText.trim()) {
      this.filteredInstructors = [...this.instructors];
      return;
    }

    const searchLower = this.searchText.toLowerCase();
    this.filteredInstructors = this.instructors.filter((instructor) =>
      instructor.name.toLowerCase().includes(searchLower),
    );
  }

  /**
   * Calcula el total de clases de todos los instructores.
   */
  getTotalClasses(): number {
    return this.instructors.reduce((sum, inst) => sum + inst.courses.length, 0);
  }

  /** Cruza los datos del instructor con los cursos que tiene asignados. */
  private mapearInstructor(instructor: InstructorResumen, clases: Class[]): InstructorInfo {
    const cursos = clases.filter((clase) => clase.instructor === instructor.nombres);

    const locations = [...new Set(cursos.map((clase) => clase.ubicacion).filter(Boolean))];
    const modalities = [
      ...new Set(
        [instructor.modalidadNombre, ...cursos.map((clase) => clase.modalidad)].filter(Boolean),
      ),
    ];

    return {
      name: instructor.nombres,
      photoUrl: instructor.fotoUrl,
      courses: cursos,
      locations,
      modalities,
    };
  }
}
