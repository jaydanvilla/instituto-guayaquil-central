import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-scroll-to-top',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './scroll-to-top.component.html',
  styleUrls: ['./scroll-to-top.component.css']
})
export class ScrollToTopComponent {
  // Controla la visibilidad del botón
  showButton: boolean = false;

  /**
   * Escucha el evento de scroll en la ventana.
   * Si el usuario baja más de 300px, muestra el botón.
   */
  @HostListener('window:scroll')
  onScroll() {
    this.showButton = window.scrollY > 300;
  }

  /**
   * Hace un scroll suave hacia la parte superior de la página.
   */
  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}