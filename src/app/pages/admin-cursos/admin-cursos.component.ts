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

  // Variables para el formulario de creación/edición
  mostrarModal = false;
  guardandoCurso = false;
  nuevoCurso: CursoRequest = this.crearCursoVacio();
  cursoAEditar: Curso | null = null;

  // Variables para el modal ejecutivo de confirmación de eliminación
  cursoAEliminar: Curso | null = null;
  eliminandoCurso = false;

  // Listas para los dropdowns
  tiposCurso: CatalogoItem[] = [];
  dias: CatalogoItem[] = [];
  ubicaciones: CatalogoItem[] = [];
  horarios: HorarioItem[] = [];
  instructores: InstructorResumen[] = [];

  // Paginación en cliente
  paginaActual = 1;
  itemsPorPagina = 5;
  opcionesItemsPorPagina = [5, 10];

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
        this.paginaActual = 1;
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
      error: (err) => {
        const mensaje = err?.error?.mensaje || 'No se pudieron cargar los días.';
        this.notificationService.show(mensaje, 'error');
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

  // ======================= PAGINACIÓN =======================

  get totalPaginas(): number {
    return Math.max(1, Math.ceil(this.cursos.length / this.itemsPorPagina));
  }

  get cursosPaginados(): Curso[] {
    const inicio = (this.paginaActual - 1) * this.itemsPorPagina;
    return this.cursos.slice(inicio, inicio + this.itemsPorPagina);
  }

  get rangoInicio(): number {
    if (this.cursos.length === 0) return 0;
    return (this.paginaActual - 1) * this.itemsPorPagina + 1;
  }

  get rangoFin(): number {
    return Math.min(this.paginaActual * this.itemsPorPagina, this.cursos.length);
  }

  get paginasArray(): number[] {
    return Array.from({ length: this.totalPaginas }, (_, i) => i + 1);
  }

  cambiarPagina(pagina: number) {
    if (pagina < 1 || pagina > this.totalPaginas) return;
    this.paginaActual = pagina;
    this.cdr.detectChanges();
  }

  cambiarItemsPorPagina(event: Event) {
    const valor = Number((event.target as HTMLSelectElement).value);
    if (!valor || valor === this.itemsPorPagina) return;
    this.itemsPorPagina = valor;
    this.paginaActual = 1;
    this.cdr.detectChanges();
  }

  // ======================= MODAL CREAR / EDITAR =======================

  abrirModal() {
    this.cursoAEditar = null;
    this.nuevoCurso = this.crearCursoVacio();
    this.mostrarModal = true;
  }

  abrirModalEditar(curso: Curso) {
    this.cursoAEditar = curso;
    this.nuevoCurso = {
      nombre: curso.nombre,
      descripcion: curso.descripcion ?? '',
      tipoCursoId: this.tiposCurso.find((t) => t.nombre === curso.tipoCurso)?.id ?? null,
      diaId: this.dias.find((d) => d.nombre === curso.dia)?.id ?? null,
      ubicacionId: this.ubicaciones.find((u) => u.nombre === curso.ubicacion)?.id ?? null,
      horaInicioId: this.horarios.find((h) => h.hora === curso.horaInicio)?.id ?? null,
      horaFinId: this.horarios.find((h) => h.hora === curso.horaFin)?.id ?? null,
      instructorId: this.instructores.find((i) => i.nombres === curso.instructor)?.id ?? null,
    };
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
    this.cursoAEditar = null;
    this.nuevoCurso = this.crearCursoVacio();
  }

  guardarCurso() {
    this.guardandoCurso = true;
    const esEdicion = !!this.cursoAEditar;
    const peticion = esEdicion
      ? this.adminCursosService.actualizar(this.cursoAEditar!.id, this.nuevoCurso)
      : this.adminCursosService.crear(this.nuevoCurso);

    peticion.subscribe({
      next: () => {
        this.guardandoCurso = false;
        this.cerrarModal();
        this.cargarCursos();
        this.notificationService.show(
          esEdicion ? 'Curso actualizado correctamente.' : 'Curso creado y publicado exitosamente.',
          'success',
          esEdicion ? 'Curso Actualizado' : 'Curso Registrado',
        );
      },
      error: () => {
        this.guardandoCurso = false;
        this.notificationService.show(
          esEdicion
            ? 'No se pudo actualizar el curso. Revisa los datos e inténtalo de nuevo.'
            : 'No se pudo guardar el curso. Revisa los datos e inténtalo de nuevo.',
          'error',
          esEdicion ? 'Error al Actualizar' : 'Error al Guardar',
        );
      },
    });
  }

  // ======================= ELIMINACIÓN =======================

  eliminarCurso(id: number) {
    this.cursoAEliminar = this.cursos.find((c) => c.id === id) ?? ({ id, nombre: 'este curso' } as Curso);
  }

  cancelarEliminacion() {
    this.cursoAEliminar = null;
  }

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

  // ======================= HELPERS =======================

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