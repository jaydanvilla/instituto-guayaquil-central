import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface Notification {
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title?: string;
  duration?: number;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notificationSubject = new Subject<Notification | null>();
  notifications$ = this.notificationSubject.asObservable();
  private timeoutId: any;

  /**
   * Muestra una notificación cristalina y reinicia el temporizador si ya había una activa.
   */
  show(
    message: string,
    type: 'success' | 'error' | 'info' | 'warning' = 'info',
    title?: string,
    duration: number = 4000
  ) {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }

    this.notificationSubject.next({ message, type, title, duration });

    this.timeoutId = setTimeout(() => {
      this.clear();
    }, duration);
  }

  /**
   * Limpia y oculta la notificación actual.
   */
  clear() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    this.notificationSubject.next(null);
  }
}
