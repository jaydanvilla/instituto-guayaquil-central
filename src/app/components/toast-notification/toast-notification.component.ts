import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService, Notification } from '../../services/notification.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-toast-notification',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast-notification.component.html',
  styleUrls: ['./toast-notification.component.css']
})
export class ToastNotificationComponent implements OnInit, OnDestroy {
  notification: Notification | null = null;
  private subscription: Subscription = new Subscription();

  constructor(private notificationService: NotificationService) {}

  ngOnInit() {
    // Nos suscribimos al servicio para escuchar nuevas notificaciones
    this.subscription = this.notificationService.notifications$.subscribe(notif => {
      if (notif && notif.message) {
        this.notification = notif;
        // Ocultamos la notificación después de 3 segundos
        setTimeout(() => {
          this.notification = null;
        }, 3000);
      }
    });
  }

  ngOnDestroy() {
    // Evitamos fugas de memoria al desuscribirnos
    this.subscription.unsubscribe();
  }

  /**
   * Retorna el color de fondo según el tipo de notificación
   */
  getBgColor(): string {
    switch (this.notification?.type) {
      case 'success': return 'bg-green-600';
      case 'error': return 'bg-red-600';
      case 'warning': return 'bg-amber-500';
      default: return 'bg-blue-600';
    }
  }
}