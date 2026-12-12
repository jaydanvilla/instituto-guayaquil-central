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

  constructor(
    private readonly adminContactoService: AdminContactoService,
    private readonly notificationService: NotificationService,
    private readonly cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.cargarMensajes();
  }

  cargarMensajes() {
    // Endpoint privado: el interceptor JWT agrega el token automáticamente.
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
   * Cambia el estado de una solicitud de "Pendiente" a "Contactado".
   */
  cambiarEstado(id: number, nuevoEstado: EstadoSolicitud) {
    this.adminContactoService.cambiarEstado(id, nuevoEstado).subscribe({
      next: () => {
        this.cargarMensajes(); // Recargamos la tabla
        this.notificationService.show('Estado actualizado correctamente.', 'success');
      },
      error: () => {
        this.notificationService.show('No se pudo actualizar el estado.', 'error');
      },
    });
  }

  eliminarMensaje(id: number) {
    if (confirm('¿Estás seguro de eliminar este mensaje?')) {
      this.adminContactoService.eliminar(id).subscribe({
        next: () => {
          this.cargarMensajes();
          this.notificationService.show('Mensaje eliminado correctamente.', 'success');
        },
        error: () => {
          this.notificationService.show('No se pudo eliminar el mensaje.', 'error');
        },
      });
    }
  }
}
