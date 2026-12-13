import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CountdownComponent } from '../../components/countdown/countdown.component';
import { LocationMapComponent } from '../../components/location-map/location-map.component';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, CountdownComponent, LocationMapComponent],
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.css'],
})
export class HomePageComponent {
  showPurposeModal = false;

  // Variables para el formulario de contacto
  contactName: string = '';
  contactEmail: string = '';
  contactMessage: string = '';

  // Estados de confirmación, envío y alerta visual
  showConfirmModal = false;
  isSendingContact = false;
  contactSuccessState = false;
  contactToast: { type: 'warning' | 'error' | 'success'; message: string } | null = null;
  private toastTimeout: any;

  constructor(private http: HttpClient) {}

  openPurposeModal() {
    this.showPurposeModal = true;
  }

  closePurposeModal() {
    this.showPurposeModal = false;
  }

  /**
   * Muestra una notificación flotante estilizada sin usar alert() nativo.
   */
  private triggerToast(type: 'warning' | 'error' | 'success', message: string) {
    this.contactToast = { type, message };
    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = setTimeout(() => {
      this.contactToast = null;
    }, 4200);
  }

  /**
   * Valida los campos y abre la ventana ejecutiva de confirmación.
   */
  submitContact() {
    if (!this.contactName.trim() || !this.contactEmail.trim() || !this.contactMessage.trim()) {
      this.triggerToast('warning', 'Por favor, completa todos los campos del formulario.');
      return;
    }

    if (!this.contactEmail.includes('@') || !this.contactEmail.includes('.')) {
      this.triggerToast('warning', 'Por favor, ingresa un correo electrónico válido.');
      return;
    }

    this.showConfirmModal = true;
  }

  cancelConfirmModal() {
    this.showConfirmModal = false;
  }

  /**
   * Ejecuta el envío real al backend tras confirmar en el modal.
   */
  confirmAndSendContact() {
    this.isSendingContact = true;

    this.http.post(`${environment.apiUrl}/api/contacto`, {
      nombre: this.contactName,
      correo: this.contactEmail,
      mensaje: this.contactMessage
    }).subscribe({
      next: () => {
        this.isSendingContact = false;
        this.showConfirmModal = false;
        this.contactSuccessState = true;
        this.triggerToast('success', '¡Solicitud enviada con éxito! Te contactaremos muy pronto.');

        // Limpiamos los campos
        this.contactName = '';
        this.contactEmail = '';
        this.contactMessage = '';
      },
      error: (err) => {
        console.error('Error al enviar contacto:', err);
        this.isSendingContact = false;
        this.showConfirmModal = false;
        this.triggerToast('error', 'Hubo un problema al enviar tu mensaje. Intenta nuevamente.');
      }
    });
  }

  /**
   * Permite volver al formulario para enviar otra consulta.
   */
  resetContactForm() {
    this.contactSuccessState = false;
  }
}
