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
              error: () => {
                this.guardando = false;
                this.notificationService.show(
                  'No se pudo actualizar la foto. La foto anterior se mantuvo. Intenta de nuevo.',
                  'error',
                  'Error al Actualizar Foto',
                );
                // No se cierra el modal para que el usuario pueda reintentar.
              },
            });
          } else {
            this.finalizarGuardado(true, true);
          }
        },
        error: () => {
          this.guardando = false;
          this.notificationService.show('No se pudo actualizar el instructor.', 'error', 'Error al Actualizar');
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
      error: () => {
        this.guardando = false;
        this.notificationService.show('No se pudo crear el instructor.', 'error', 'Error al Guardar');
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

  /**
   * Abre el modal cristalino de confirmación antes de eliminar.
   */
  eliminarInstructor(id: number) {
    this.instructorAEliminar =
      this.instructores.find((i) => i.id === id) ?? ({ id, nombres: 'este instructor' } as Instructor);
  }

  cancelarEliminacion() {
    this.instructorAEliminar = null;
  }

  /**
   * Ejecuta la eliminación real tras confirmar en el modal ejecutivo.
   */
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

  private crearInstructorVacio(): InstructorRequest {
    return {
      nombres: '',
      modalidadId: null,
    };
  }
}
