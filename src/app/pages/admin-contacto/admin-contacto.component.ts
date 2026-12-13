import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminContactoService } from './services/admin-contacto.service';
import { NotificationService } from '../../services/notification.service';
import { EstadoSolicitud, SolicitudContacto } from './models/solicitud-contacto.model';

@Component({
  selector: 'app-admin-contacto',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-contacto.component.html',
  styleUrls: ['./admin-contacto.component.css'],
})
export class AdminContactoComponent implements OnInit {
  mensajes: SolicitudContacto[] = [];

  // Variables para el modal de detalle del mensaje
  mensajeSeleccionado: SolicitudContacto | null = null;

  // Variables para el modal de confirmación de eliminación
  mensajeAEliminar: SolicitudContacto | null = null;
  eliminandoMensaje = false;

  constructor(
    private readonly adminContactoService: AdminContactoService,
    private readonly notificationService: NotificationService,
    private readonly cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.cargarMensajes();
  }

  /**
   * Carga la lista de mensajes desde el backend.
   */
  cargarMensajes() {
    this.adminContactoService.listar().subscribe({
      next: (data) => {
        this.mensajes = data;
        this.cdr.detectChanges();
      },
      error: () => {
        this.notificationService.show('No se pudieron cargar los mensajes.', 'error');
      },
    });
  }

  /**
   * Cuenta los mensajes que están en estado 'Pendiente' para las tarjetas KPI.
   */
  get pendientesCount(): number {
    return this.mensajes.filter(m => m.estado === 'Pendiente').length;
  }

  /**
   * Cuenta los mensajes que están en estado 'Contactado' para las tarjetas KPI.
   */
  get contactadosCount(): number {
    return this.mensajes.filter(m => m.estado === 'Contactado').length;
  }

  /**
   * Abre el modal con el detalle completo del mensaje seleccionado.
   */
  verDetalleMensaje(msg: SolicitudContacto) {
    this.mensajeSeleccionado = msg;
  }

  /**
   * Cierra el modal de detalle.
   */
  cerrarDetalleMensaje() {
    this.mensajeSeleccionado = null;
  }

  /**
   * Cambia el estado de una solicitud de "Pendiente" a "Contactado" (o viceversa).
   */
  cambiarEstado(id: number, nuevoEstado: EstadoSolicitud) {
    this.adminContactoService.cambiarEstado(id, nuevoEstado).subscribe({
      next: () => {
        this.cargarMensajes(); // Recargamos la tabla para reflejar el cambio
        this.notificationService.show('Estado actualizado correctamente.', 'success');
      },
      error: () => {
        this.notificationService.show('No se pudo actualizar el estado.', 'error');
      },
    });
  }

  /**
   * Prepara el mensaje para ser eliminado y abre el modal de confirmación.
   */
  eliminarMensaje(id: number) {
    this.mensajeAEliminar = this.mensajes.find(m => m.id === id) || null;
  }

  /**
   * Cancela la eliminación y cierra el modal.
   */
  cancelarEliminacion() {
    this.mensajeAEliminar = null;
  }

  /**
   * Ejecuta la eliminación real en el backend tras confirmar en el modal.
   */
  confirmarEliminacion() {
    if (!this.mensajeAEliminar) return;

    this.eliminandoMensaje = true;
    this.adminContactoService.eliminar(this.mensajeAEliminar.id).subscribe({
      next: () => {
        this.eliminandoMensaje = false;
        this.mensajeAEliminar = null;
        this.cargarMensajes();
        this.notificationService.show('Mensaje eliminado correctamente.', 'success');
      },
      error: () => {
        this.eliminandoMensaje = false;
        this.mensajeAEliminar = null;
        this.notificationService.show('No se pudo eliminar el mensaje.', 'error');
      },
    });
  }
}