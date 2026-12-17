import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AdminInstructoresService } from './services/admin-instructores.service';
import { NotificationService } from '../../services/notification.service';
import { Instructor, InstructorRequest, ModalidadItem } from './models/instructor.model';

@Component({
  selector: 'app-admin-instructores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-instructores.component.html',
  styleUrls: ['./admin-instructores.component.css'],
})
export class AdminInstructoresComponent implements OnInit {
  instructores: Instructor[] = [];
  modalidades: ModalidadItem[] = [];

  // Variables del formulario de creación/edición
  mostrarModal = false;
  nuevoInstructor: InstructorRequest = this.crearInstructorVacio();
  instructorAEditar: Instructor | null = null;

  // Para la foto y su vista previa en vivo
  archivoSeleccionado: File | null = null;
  vistaPreviaFoto: string | null = null;
  guardando = false;

  // Variables para el modal ejecutivo de confirmación de eliminación
  instructorAEliminar: Instructor | null = null;
  eliminandoInstructor = false;

  // Paginación en cliente
  paginaActual = 1;
  itemsPorPagina = 5;
  opcionesItemsPorPagina = [5, 10];

  constructor(
    private readonly adminInstructoresService: AdminInstructoresService,
    private readonly notificationService: NotificationService,
    private readonly cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.cargarInstructores();
    this.cargarModalidades();
  }

  cargarInstructores() {
    this.adminInstructoresService.listar().subscribe({
      next: (data) => {
        this.instructores = data;
        this.paginaActual = 1;
        this.cdr.detectChanges();
      },
      error: () => {
        this.notificationService.show('No se pudieron cargar los instructores.', 'error', 'Error de Carga');
      },
    });
  }

  cargarModalidades() {
    this.adminInstructoresService.listarModalidades().subscribe({
      next: (data) => {
        this.modalidades = data;
        this.cdr.detectChanges();
      },
      error: () => {
        this.notificationService.show('No se pudieron cargar las modalidades.', 'error');
      },
    });
  }

  // ======================= PAGINACIÓN =======================

  get totalPaginas(): number {
    return Math.max(1, Math.ceil(this.instructores.length / this.itemsPorPagina));
  }

  get instructoresPaginados(): Instructor[] {
    const inicio = (this.paginaActual - 1) * this.itemsPorPagina;
    return this.instructores.slice(inicio, inicio + this.itemsPorPagina);
  }

  get rangoInicio(): number {
    if (this.instructores.length === 0) return 0;
    return (this.paginaActual - 1) * this.itemsPorPagina + 1;
  }

  get rangoFin(): number {
    return Math.min(this.paginaActual * this.itemsPorPagina, this.instructores.length);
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
    this.instructorAEditar = null;
    this.nuevoInstructor = this.crearInstructorVacio();
    this.archivoSeleccionado = null;
    this.vistaPreviaFoto = null;
    this.mostrarModal = true;
  }

  abrirModalEditar(inst: Instructor) {
    this.instructorAEditar = inst;
    this.nuevoInstructor = {
      nombres: inst.nombres,
      modalidadId: this.modalidades.find((m) => m.nombre === inst.modalidadNombre)?.id ?? null,
    };
    this.archivoSeleccionado = null;
    this.vistaPreviaFoto = inst.fotoUrl ?? null;
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
    this.instructorAEditar = null;
    this.nuevoInstructor = this.crearInstructorVacio();
    this.archivoSeleccionado = null;
    this.vistaPreviaFoto = null;
  }

  // Captura el archivo y genera una vista previa inmediata en el modal
  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      this.archivoSeleccionado = file;
      const reader = new FileReader();
      reader.onload = () => {
        this.vistaPreviaFoto = reader.result as string;
        this.cdr.detectChanges();
      };
      reader.readAsDataURL(file);
    }
  }

  guardarInstructor() {
    if (!this.nuevoInstructor.nombres || !this.nuevoInstructor.modalidadId) {
      this.notificationService.show('Completa los campos obligatorios.', 'warning', 'Campos Requeridos');
      return;
    }

    this.guardando = true;
    const esEdicion = !!this.instructorAEditar;

    if (esEdicion) {
      this.adminInstructoresService.actualizar(this.instructorAEditar!.id, this.nuevoInstructor).subscribe({
        next: (instructorActualizado) => {
          if (this.archivoSeleccionado) {
            this.adminInstructoresService.actualizarFoto(instructorActualizado.id, this.archivoSeleccionado).subscribe({
              next: () => this.finalizarGuardado(true, true),
              error: (err) => {
                this.guardando = false;
                const mensaje = err?.error?.mensaje || 'No se pudo actualizar la foto. La foto anterior se mantuvo. Intenta de nuevo.';
                this.notificationService.show(mensaje, 'error', 'Error al Actualizar Foto');
                // No se cierra el modal para que el usuario pueda reintentar.
              },
            });
          } else {
            this.finalizarGuardado(true, true);
          }
        },
        error: (err) => {
          this.guardando = false;
          const mensaje = err?.error?.mensaje || 'No se pudo actualizar el instructor.';
          this.notificationService.show(mensaje, 'error', 'Error al Actualizar');
        },
      });
      return;
    }

    this.adminInstructoresService.crear(this.nuevoInstructor).subscribe({
      next: (instructorCreado) => {
        if (this.archivoSeleccionado) {
          this.adminInstructoresService.subirFoto(instructorCreado.id, this.archivoSeleccionado).subscribe({
            next: () => this.finalizarGuardado(true, false),
            error: () => {
              this.notificationService.show(
                'Instructor creado, pero hubo un error al subir la foto.',
                'warning',
                'Aviso de Imagen',
              );
              this.finalizarGuardado(false, false);
            },
          });
        } else {
          this.finalizarGuardado(true, false);
        }
      },
      error: (err) => {
        this.guardando = false;
        const mensaje = err?.error?.mensaje || 'No se pudo crear el instructor.';
        this.notificationService.show(mensaje, 'error', 'Error al Guardar');
      },
    });
  }

  finalizarGuardado(mostrarExito = true, esEdicion = false) {
    this.guardando = false;
    this.cerrarModal();
    this.cargarInstructores();
    if (mostrarExito) {
      this.notificationService.show(
        esEdicion ? 'Instructor actualizado correctamente.' : 'Instructor guardado exitosamente.',
        'success',
        esEdicion ? 'Docente Actualizado' : 'Docente Registrado',
      );
    }
  }

  // ======================= ELIMINACIÓN =======================

  eliminarInstructor(id: number) {
    this.instructorAEliminar =
      this.instructores.find((i) => i.id === id) ?? ({ id, nombres: 'este instructor' } as Instructor);
  }

  cancelarEliminacion() {
    this.instructorAEliminar = null;
  }

  confirmarEliminacion() {
    if (!this.instructorAEliminar) return;

    this.eliminandoInstructor = true;
    this.adminInstructoresService.eliminar(this.instructorAEliminar.id).subscribe({
      next: () => {
        this.eliminandoInstructor = false;
        this.instructorAEliminar = null;
        this.cargarInstructores();
        this.notificationService.show('Instructor eliminado correctamente.', 'success', 'Docente Eliminado');
      },
      error: (err) => {
        this.eliminandoInstructor = false;
        this.instructorAEliminar = null;
        const mensaje = err?.error?.mensaje || 'No se pudo eliminar el instructor. Intenta de nuevo.';
        this.notificationService.show(mensaje, 'error', 'No se puede eliminar');
      },
    });
  }

  // ======================= HELPERS =======================

  private crearInstructorVacio(): InstructorRequest {
    return {
      nombres: '',
      modalidadId: null,
    };
  }
}