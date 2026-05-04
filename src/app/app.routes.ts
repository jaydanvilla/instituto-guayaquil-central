import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { SchedulePageComponent } from './pages/schedule-page/schedule-page.component';
import { InstructorsPageComponent } from './pages/instructors-page/instructors-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'horario', component: SchedulePageComponent },
  { path: 'instructores', component: InstructorsPageComponent },
  { path: '**', redirectTo: '' }
];