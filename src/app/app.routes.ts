import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { SchedulePageComponent } from './pages/schedule-page/schedule-page.component';
import { InstructorsPageComponent } from './pages/instructors-page/instructors-page.component';
import { LoginComponent } from './pages/login/login.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { AdminCursosComponent } from './pages/admin-cursos/admin-cursos.component';
import { AdminInstructoresComponent } from './pages/admin-instructores/admin-instructores.component';
import { AdminContactoComponent } from './pages/admin-contacto/admin-contacto.component';
import { PublicLayoutComponent } from './layouts/public-layout/public-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { authGuard } from './services/auth.guard';

/**
 * Definición de rutas de la aplicación.
 *
 * Las páginas públicas se renderizan dentro de `PublicLayoutComponent`
 * (navbar + footer) y las administrativas dentro de `AdminLayoutComponent`
 * (sidebar + contenido). El componente raíz sólo expone un `router-outlet`.
 */
export const routes: Routes = [
  // Sitio público: comparte navbar, footer y botones flotantes.
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      { path: '', component: HomePageComponent },
      { path: 'horario', component: SchedulePageComponent },
      { path: 'instructores', component: InstructorsPageComponent },
      { path: 'login', component: LoginComponent }
    ]
  },

  // Panel de administración: protegido por el guard y con sidebar propio.
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', component: AdminDashboardComponent },
      { path: 'cursos', component: AdminCursosComponent },
      { path: 'instructores', component: AdminInstructoresComponent },
      { path: 'contacto', component: AdminContactoComponent }
    ]
  },

  // Ruta comodín: cualquier ruta desconocida vuelve al inicio.
  { path: '**', redirectTo: '' }
];
