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

  // Paginación en cliente
  paginaActual = 1;
  itemsPorPagina = 5;
  opcionesItemsPorPagina = [5, 10];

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
        this.paginaActual = 1;
        this.cdr.detectChanges();
      },
      error: (err) => {
        const mensaje = err?.error?.mensaje || 'No se pudieron cargar los mensajes.';
        this.notificationService.show(mensaje, 'error');
      },
    });
  }

  // ======================= PAGINACIÓN =======================

  get totalPaginas(): number {
    return Math.max(1, Math.ceil(this.mensajes.length / this.itemsPorPagina));
  }

  get mensajesPaginados(): SolicitudContacto[] {
    const inicio = (this.paginaActual - 1) * this.itemsPorPagina;
    return this.mensajes.slice(inicio, inicio + this.itemsPorPagina);
  }

  get rangoInicio(): number {
    if (this.mensajes.length === 0) return 0;
    return (this.paginaActual - 1) * this.itemsPorPagina + 1;
  }

  get rangoFin(): number {
    return Math.min(this.paginaActual * this.itemsPorPagina, this.mensajes.length);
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

  // ======================= KPIs =======================

  get pendientesCount(): number {
    return this.mensajes.filter(m => m.estado === 'Pendiente').length;
  }

  get contactadosCount(): number {
    return this.mensajes.filter(m => m.estado === 'Contactado').length;
  }

  // ======================= MODAL DETALLE =======================

  verDetalleMensaje(msg: SolicitudContacto) {
    this.mensajeSeleccionado = msg;
  }

  cerrarDetalleMensaje() {
    this.mensajeSeleccionado = null;
  }

  // ======================= CAMBIO DE ESTADO =======================

  cambiarEstado(id: number, nuevoEstado: EstadoSolicitud) {
    this.adminContactoService.cambiarEstado(id, nuevoEstado).subscribe({
      next: () => {
        this.cargarMensajes();
        this.notificationService.show('Estado actualizado correctamente.', 'success');
      },
      error: (err) => {
        const mensaje = err?.error?.mensaje || 'No se pudo actualizar el estado.';
        this.notificationService.show(mensaje, 'error');
      },
    });
  }

  // ======================= ELIMINACIÓN =======================

  eliminarMensaje(id: number) {
    this.mensajeAEliminar = this.mensajes.find(m => m.id === id) || null;
  }

  cancelarEliminacion() {
    this.mensajeAEliminar = null;
  }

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
      error: (err) => {
        this.eliminandoMensaje = false;
        this.mensajeAEliminar = null;
        const mensaje = err?.error?.mensaje || 'No se pudo eliminar el mensaje.';
        this.notificationService.show(mensaje, 'error');
      },
    });
  }
}