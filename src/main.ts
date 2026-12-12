import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

/**
 * Punto de entrada de la aplicación Angular.
 * Inicializa el componente raíz (AppComponent) con la configuración global (appConfig).
 */
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));