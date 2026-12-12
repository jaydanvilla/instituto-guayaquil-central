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

  // Variables del formulario
  mostrarModal = false;
  nuevoInstructor: InstructorRequest = this.crearInstructorVacio();

  // Para la foto
  archivoSeleccionado: File | null = null;
  guardando = false;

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
        this.notificationService.show('No se pudieron cargar los instructores.', 'error');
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
    this.mostrarModal = true;
    this.nuevoInstructor = this.crearInstructorVacio();
    this.archivoSeleccionado = null;
  }

  cerrarModal() {
    this.mostrarModal = false;
  }

  // Captura el archivo cuando el usuario lo selecciona en el input
  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      this.archivoSeleccionado = file;
    }
  }

  guardarInstructor() {
    if (!this.nuevoInstructor.nombres || !this.nuevoInstructor.modalidadId) {
      this.notificationService.show('Completa los campos obligatorios.', 'warning');
      return;
    }

    this.guardando = true;

    // 1. Primero creamos al instructor (sin foto)
    this.adminInstructoresService.crear(this.nuevoInstructor).subscribe({
      next: (instructorCreado) => {
        // 2. Si hay una foto seleccionada, la subimos al endpoint correspondiente
        if (this.archivoSeleccionado) {
          this.adminInstructoresService.subirFoto(instructorCreado.id, this.archivoSeleccionado).subscribe({
            next: () => this.finalizarGuardado(),
            error: () => {
              this.notificationService.show(
                'Instructor creado, pero hubo un error al subir la foto.',
                'warning',
              );
              this.finalizarGuardado(false);
            },
          });
        } else {
          this.finalizarGuardado();
        }
      },
      error: () => {
        this.guardando = false;
        this.notificationService.show('No se pudo crear el instructor.', 'error');
      },
    });
  }

  finalizarGuardado(mostrarExito = true) {
    this.guardando = false;
    this.cerrarModal();
    this.cargarInstructores();
    if (mostrarExito) {
      this.notificationService.show('Instructor guardado exitosamente.', 'success');
    }
  }

  eliminarInstructor(id: number) {
    if (confirm('¿Estás seguro de eliminar este instructor?')) {
      this.adminInstructoresService.eliminar(id).subscribe({
        next: () => {
          this.cargarInstructores();
          this.notificationService.show('Instructor eliminado correctamente.', 'success');
        },
        error: () => {
          this.notificationService.show(
            'No se pudo eliminar el instructor. Puede tener cursos asociados.',
            'error',
          );
        },
      });
    }
  }

  /** Devuelve un formulario vacío para reutilizarlo al abrir el modal. */
  private crearInstructorVacio(): InstructorRequest {
    return {
      nombres: '',
      modalidadId: null,
    };
  }
}
