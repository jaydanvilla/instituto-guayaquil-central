import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DarkModeService } from '../../services/dark-mode.service';

@Component({
  selector: 'app-dark-mode-toggle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dark-mode-toggle.component.html',
  styleUrls: ['./dark-mode-toggle.component.css']
})
export class DarkModeToggleComponent implements OnInit {
  isDarkMode: boolean = false;

  constructor(private darkModeService: DarkModeService) {}

  ngOnInit() {
    // Nos suscribimos al observable del servicio para saber si el modo oscuro está activo
    this.darkModeService.isDarkMode$.subscribe(isDark => {
      this.isDarkMode = isDark;
    });
  }

  /**
   * Alterna entre modo claro y oscuro usando el servicio central
   */
  toggleDarkMode() {
    this.darkModeService.toggleDarkMode();
  }
}