import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CountdownComponent } from '../../components/countdown/countdown.component';
import { LocationMapComponent } from '../../components/location-map/location-map.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, CountdownComponent, LocationMapComponent],
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.css']
})
export class HomePageComponent {
  showPurposeModal = false;
  contactEmail: string = '';

  openPurposeModal() {
    this.showPurposeModal = true;
  }

  closePurposeModal() {
    this.showPurposeModal = false;
  }

  submitContact() {
    if (this.contactEmail && this.contactEmail.includes('@')) {
      alert(`✅ Gracias por tu interés. Enviaremos información a: ${this.contactEmail}`);
      this.contactEmail = '';
    } else {
      alert('⚠️ Por favor, ingresa un correo válido.');
    }
  }
}