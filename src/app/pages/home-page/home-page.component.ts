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

  constructor(private http: HttpClient) {}

  openPurposeModal() {
    this.showPurposeModal = true;
  }

  closePurposeModal() {
    this.showPurposeModal = false;
  }

  /**
   * Envía los datos del formulario de contacto al backend.
   */
  submitContact() {
    if (!this.contactName || !this.contactEmail || !this.contactMessage) {
      alert('Por favor, completa todos los campos del formulario.');
      return;
    }

    if (!this.contactEmail.includes('@')) {
      alert('Por favor, ingresa un correo electrónico válido.');
      return;
    }

    // Enviamos los datos reales al backend
    this.http.post(`${environment.apiUrl}/api/contacto`, { 
      nombre: this.contactName,
      correo: this.contactEmail,
      mensaje: this.contactMessage
    }).subscribe({
      next: () => {
        alert('Gracias por escribirnos. Hemos recibido tu mensaje y te contactaremos pronto.');
        // Limpiamos los campos
        this.contactName = '';
        this.contactEmail = '';
        this.contactMessage = '';
      },
      error: (err) => {
        console.error('Error al enviar contacto:', err);
        alert('Hubo un error al enviar tu mensaje. Intenta de nuevo.');
      }
    });
  }
}