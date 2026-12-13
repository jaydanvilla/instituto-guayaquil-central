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

  // Variables para el formulario de creación
  mostrarModal = false;
  guardandoCurso = false;
  nuevoCurso: CursoRequest = this.crearCursoVacio();

  // Variables para el modal ejecutivo de confirmación de eliminación
  cursoAEliminar: Curso | null = null;
  eliminandoCurso = false;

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
        this.notificationService.show('No se pudieron cargar los cursos.', 'error', 'Error de Carga');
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
    this.nuevoCurso = this.crearCursoVacio();
  }

  cerrarModal() {
    this.mostrarModal = false;
  }

  guardarCurso() {
    this.guardandoCurso = true;
    this.adminCursosService.crear(this.nuevoCurso).subscribe({
      next: () => {
        this.guardandoCurso = false;
        this.cerrarModal();
        this.cargarCursos();
        this.notificationService.show('Curso creado y publicado exitosamente.', 'success', 'Curso Registrado');
      },
      error: () => {
        this.guardandoCurso = false;
        this.notificationService.show(
          'No se pudo guardar el curso. Revisa los datos e inténtalo de nuevo.',
          'error',
          'Error al Guardar',
        );
      },
    });
  }

  /**
   * Abre el modal cristalino de confirmación antes de eliminar.
   */
  eliminarCurso(id: number) {
    this.cursoAEliminar = this.cursos.find((c) => c.id === id) ?? ({ id, nombre: 'este curso' } as Curso);
  }

  cancelarEliminacion() {
    this.cursoAEliminar = null;
  }

  /**
   * Ejecuta la eliminación real tras confirmar en el modal ejecutivo.
   */
  confirmarEliminacion() {
    if (!this.cursoAEliminar) return;

    this.eliminandoCurso = true;
    this.adminCursosService.eliminar(this.cursoAEliminar.id).subscribe({
      next: () => {
        this.eliminandoCurso = false;
        this.cursoAEliminar = null;
        this.cargarCursos();
        this.notificationService.show('Curso eliminado correctamente.', 'success', 'Registro Eliminado');
      },
      error: () => {
        this.eliminandoCurso = false;
        this.cursoAEliminar = null;
        this.notificationService.show(
          'No se pudo eliminar el curso porque tiene datos asociados.',
          'error',
          'No se puede eliminar',
        );
      },
    });
  }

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
