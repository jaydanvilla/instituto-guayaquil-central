import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http'; // <-- NUEVO
import { routes } from './app.routes';
import { jwtInterceptor } from './services/jwt.interceptor'; // <-- Lo crearemos en el siguiente paso

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([jwtInterceptor])) // <-- NUEVO
  ]
};