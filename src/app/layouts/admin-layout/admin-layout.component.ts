import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastNotificationComponent } from '../../components/toast-notification/toast-notification.component';
import { DarkModeToggleComponent } from '../../components/dark-mode-toggle/dark-mode-toggle.component';

/**
 * Plantilla base del panel de administración.
 *
 * Muestra el menú lateral de gestión y renderiza las páginas administrativas
 * dentro del router outlet ubicado a la derecha.
 */
@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, ToastNotificationComponent, DarkModeToggleComponent],
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.css']
})
export class AdminLayoutComponent {
  /**
   * @param authService Servicio de autenticación para cerrar sesión.
   * @param router Router de Angular para redirigir al login.
   */
  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  /**
   * Cierra la sesión del administrador y redirige a la pantalla de login.
   */
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
