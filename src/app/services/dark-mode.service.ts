import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class DarkModeService {
  // Inicia en true para mantener coherencia con el tema institucional oscuro
  private isDarkModeSubject = new BehaviorSubject<boolean>(true);
  isDarkMode$ = this.isDarkModeSubject.asObservable();

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      const savedMode = localStorage.getItem('darkMode');
      // Si el usuario nunca ha elegido tema, arranca en modo oscuro (true)
      const isDark = savedMode !== null ? savedMode === 'true' : true;
      this.setDarkMode(isDark);
    }
  }

  /**
   * Alterna entre modo claro y oscuro.
   */
  toggleDarkMode() {
    this.setDarkMode(!this.isDarkModeSubject.value);
  }

  /**
   * Aplica el modo oscuro al documento y lo guarda en localStorage.
   */
  private setDarkMode(isDark: boolean) {
    this.isDarkModeSubject.next(isDark);
    if (isPlatformBrowser(this.platformId)) {
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      localStorage.setItem('darkMode', String(isDark));
    }
  }
}
