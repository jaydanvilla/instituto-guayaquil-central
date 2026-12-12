import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AdminCursosService } from './services/admin-cursos.service';
import { NotificationService } from '../../services/notification.service';
import {
  CatalogoItem,
  Curso,
  CursoRequest,
  HorarioItem,
  InstructorResumen,
} from './models/curso.model';

@Component({
  selector: 'app-admin-cursos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-cursos.component.html',
  styleUrls: ['./admin-cursos.component.css'],
})
export class AdminCursosComponent implements OnInit {
  cursos: Curso[] = [];

  // Variables para el formulario
  mostrarModal = false;
  nuevoCurso: CursoRequest = this.crearCursoVacio();

  // Listas para los dropdowns
  tiposCurso: CatalogoItem[] = [];
  dias: CatalogoItem[] = [];
  ubicaciones: CatalogoItem[] = [];
  horarios: HorarioItem[] = [];
  instructores: InstructorResumen[] = [];

  constructor(
    private readonly adminCursosService: AdminCursosService,
    private readonly notificationService: NotificationService,
    private readonly cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.cargarCursos();
    this.cargarCatalogos();
  }

  cargarCursos() {
    this.adminCursosService.listar().subscribe({
      next: (data) => {
        this.cursos = data;
        this.cdr.detectChanges();
      },
      error: () => {
        this.notificationService.show('No se pudieron cargar los cursos.', 'error');
      },
    });
  }

  cargarCatalogos() {
    this.adminCursosService.listarTiposCurso().subscribe({
      next: (data) => {
        this.tiposCurso = data;
        this.cdr.detectChanges();
      },
      error: () => {
        this.notificationService.show('No se pudieron cargar los tipos de curso.', 'error');
      },
    });

    this.adminCursosService.listarDias().subscribe({
      next: (data) => {
        this.dias = data;
        this.cdr.detectChanges();
      },
      error: () => {
        this.notificationService.show('No se pudieron cargar los días.', 'error');
      },
    });

    this.adminCursosService.listarUbicaciones().subscribe({
      next: (data) => {
        this.ubicaciones = data;
        this.cdr.detectChanges();
      },
      error: () => {
        this.notificationService.show('No se pudieron cargar las ubicaciones.', 'error');
      },
    });

    this.adminCursosService.listarHorarios().subscribe({
      next: (data) => {
        this.horarios = data;
        this.cdr.detectChanges();
      },
      error: () => {
        this.notificationService.show('No se pudieron cargar los horarios.', 'error');
      },
    });

    this.adminCursosService.listarInstructores().subscribe({
      next: (data) => {
        this.instructores = data;
        this.cdr.detectChanges();
      },
      error: () => {
        this.notificationService.show('No se pudieron cargar los instructores.', 'error');
      },
    });
  }

  abrirModal() {
    this.mostrarModal = true;
    // Reseteamos el formulario
    this.nuevoCurso = this.crearCursoVacio();
  }

  cerrarModal() {
    this.mostrarModal = false;
  }

  guardarCurso() {
    this.adminCursosService.crear(this.nuevoCurso).subscribe({
      next: () => {
        this.cerrarModal();
        this.cargarCursos(); // Recargamos la tabla
        this.notificationService.show('Curso creado exitosamente.', 'success');
      },
      error: () => {
        this.notificationService.show(
          'No se pudo guardar el curso. Revisa los datos e inténtalo de nuevo.',
          'error',
        );
      },
    });
  }

  eliminarCurso(id: number) {
    if (confirm('¿Estás seguro de eliminar este curso?')) {
      this.adminCursosService.eliminar(id).subscribe({
        next: () => {
          this.cargarCursos();
          this.notificationService.show('Curso eliminado correctamente.', 'success');
        },
        error: () => {
          this.notificationService.show(
            'No se pudo eliminar el curso porque tiene datos asociados.',
            'error',
          );
        },
      });
    }
  }

  /** Devuelve un formulario vacío para reutilizarlo al abrir el modal. */
  private crearCursoVacio(): CursoRequest {
    return {
      nombre: '',
      descripcion: '',
      tipoCursoId: null,
      diaId: null,
      ubicacionId: null,
      horaInicioId: null,
      horaFinId: null,
      instructorId: null,
    };
  }
}
