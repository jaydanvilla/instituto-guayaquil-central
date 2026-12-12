import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  isMenuOpen = false;

  constructor(private router: Router) {}

  /**
   * Abre y cierra el menú móvil
   */
  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  /**
   * Cierra el menú móvil al hacer clic en un enlace
   */
  closeMenu() {
    this.isMenuOpen = false;
  }

    /**
   * Abre el panel de administración o el login en una pestaña nueva.
   */
  goToLogin() {
    const token = localStorage.getItem('token');
    if (token) {
      // Si ya está logueado, abre el panel de admin en pestaña nueva
      window.open('/admin', '_blank');
    } else {
      // Si no, abre el login en pestaña nueva
      window.open('/login', '_blank');
    }
    this.closeMenu(); // Cerramos el menú móvil por si estaba abierto
  }
  
}