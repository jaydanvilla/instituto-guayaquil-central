import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { DarkModeToggleComponent } from '../../components/dark-mode-toggle/dark-mode-toggle.component';
import { WhatsappButtonComponent } from '../../components/whatsapp-button/whatsapp-button.component';
import { ToastNotificationComponent } from '../../components/toast-notification/toast-notification.component';
import { ScrollToTopComponent } from '../../components/scroll-to-top/scroll-to-top.component';

/**
 * Plantilla base del sitio público.
 *
 * Agrupa la barra de navegación, los botones flotantes, el pie de página y el
 * contenedor donde el router renderiza las páginas públicas.
 */
@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    FooterComponent,
    DarkModeToggleComponent,
    WhatsappButtonComponent,
    ToastNotificationComponent,
    ScrollToTopComponent
  ],
  templateUrl: './public-layout.component.html',
  styleUrls: ['./public-layout.component.css']
})
export class PublicLayoutComponent {}
