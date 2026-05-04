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
  // Enlace directo de WhatsApp (código QR)
  whatsappLink = 'https://api.whatsapp.com/qr/QLLDTKP5MLQ4N1?autoload=1&app_absent=0';

  openWhatsApp() {
    window.open(this.whatsappLink, '_blank');
  }
}