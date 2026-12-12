import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

/**
 * Interfaz que define la estructura de una notificación.
 */
export interface Notification {
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notificationSubject = new Subject<Notification>();
  notifications$ = this.notificationSubject.asObservable();

  /**
   * Muestra una notificación y la oculta automáticamente después de 3 segundos.
   */
  show(message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info') {
    this.notificationSubject.next({ message, type });
    setTimeout(() => {
      this.clear();
    }, 3000);
  }

  /**
   * Limpia la notificación actual.
   */
  clear() {
    this.notificationSubject.next({ message: '', type: 'info' });
  }
}