import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './whatsapp-button.component.html',
  styleUrls: ['./whatsapp-button.component.css']
})
export class WhatsappButtonComponent {
  /**
   * Enlace directo de WhatsApp (obtenido del código QR del instituto).
   */
  whatsappLink = 'https://api.whatsapp.com/qr/QLLDTKP5MLQ4N1?autoload=1&app_absent=0';

  /**
   * Abre el enlace de WhatsApp en una nueva pestaña.
   */
  openWhatsApp() {
    window.open(this.whatsappLink, '_blank');
  }
}