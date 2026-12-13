import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';
import { AdminCursosService } from '../admin-cursos/services/admin-cursos.service';
import { AdminInstructoresService } from '../admin-instructores/services/admin-instructores.service';
import { AdminContactoService } from '../admin-contacto/services/admin-contacto.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css'],
})
export class AdminDashboardComponent implements OnInit {
  totalCursos = 0;
  totalInstructores = 0;
  totalMensajes = 0;

  constructor(
    private readonly cursosService: AdminCursosService,
    private readonly instructoresService: AdminInstructoresService,
    private readonly contactoService: AdminContactoService,
    private readonly notificationService: NotificationService,
    private readonly cdr: ChangeDetectorRef,
    private readonly authService: AuthService,
    private readonly router: Router,
  ) {}

  ngOnInit() {
    this.cargarEstadisticas();
  }

  /**
   * Carga los totales reutilizando los servicios de cada módulo.
   */
  cargarEstadisticas() {
    this.cursosService.listar().subscribe({
      next: (data) => {
        this.totalCursos = data.length;
        this.cdr.detectChanges();
      },
      error: () => {
        this.notificationService.show('No se pudo cargar el total de cursos.', 'error', 'Error de Carga');
      },
    });

    this.instructoresService.listar().subscribe({
      next: (data) => {
        this.totalInstructores = data.length;
        this.cdr.detectChanges();
      },
      error: () => {
        this.notificationService.show('No se pudo cargar el total de instructores.', 'error', 'Error de Carga');
      },
    });

    this.contactoService.listar().subscribe({
      next: (data) => {
        this.totalMensajes = data.length;
        this.cdr.detectChanges();
      },
      error: () => {
        this.notificationService.show('No se pudo cargar el total de mensajes.', 'error', 'Error de Carga');
      },
    });
  }

  logout() {
    this.authService.logout();
    this.notificationService.show('Has cerrado sesión correctamente.', 'info', 'Sesión Finalizada');
    this.router.navigate(['/login']);
  }
}
