import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = '';
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private notificationService: NotificationService
  ) {}

  /**
   * Envía las credenciales al backend para autenticar al administrador.
   */
  onSubmit() {
    if (!this.username.trim() || !this.password.trim()) {
      this.errorMessage = 'Por favor, ingrese usuario y contraseña.';
      this.notificationService.show(this.errorMessage, 'warning', 'Campos Requeridos');
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(this.username, this.password).subscribe({
      next: () => {
        this.isLoading = false;
        this.notificationService.show('Sesión iniciada correctamente.', 'success', 'Bienvenido a IGC Admin');
        this.router.navigate(['/admin']);
      },
      error: (err) => {
        this.isLoading = false;
        if (err.status === 401) {
          this.errorMessage = 'Credenciales incorrectas. Verifique sus datos.';
        } else {
          this.errorMessage = 'Error de conexión con el servidor.';
        }
        this.notificationService.show(this.errorMessage, 'error', 'Acceso Denegado');
      }
    });
  }
}
