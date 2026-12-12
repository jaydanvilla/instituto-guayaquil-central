import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { CatalogoItem, HorarioItem, InstructorResumen } from '../models/catalogo.model';

/**
 * Acceso a los catálogos públicos del backend.
 *
 * Los catálogos alimentan los selectores del panel de administración y los
 * filtros de las páginas públicas.
 */
@Injectable({
  providedIn: 'root',
})
export class CatalogService {
  private readonly apiUrl = `${environment.apiUrl}/api/catalogo`;

  constructor(private readonly http: HttpClient) {}

  /** Tipos de curso (Fundamental, Complementario, Nuevo...). */
  getTiposCurso(): Observable<CatalogoItem[]> {
    return this.http.get<CatalogoItem[]>(`${this.apiUrl}/tipos-curso`);
  }

  /** Días de la semana disponibles. */
  getDias(): Observable<CatalogoItem[]> {
    return this.http.get<CatalogoItem[]>(`${this.apiUrl}/dias`);
  }

  /** Ubicaciones físicas o virtuales. */
  getUbicaciones(): Observable<CatalogoItem[]> {
    return this.http.get<CatalogoItem[]>(`${this.apiUrl}/ubicaciones`);
  }

  /** Horarios de entrada/salida reutilizables. */
  getHorarios(): Observable<HorarioItem[]> {
    return this.http.get<HorarioItem[]>(`${this.apiUrl}/horarios`);
  }

  /** Modalidades de asistencia. */
  getModalidades(): Observable<CatalogoItem[]> {
    return this.http.get<CatalogoItem[]>(`${this.apiUrl}/modalidades`);
  }

  /** Instructores registrados (no pertenece a `/api/catalogo`, pero se agrupa aquí). */
  getInstructores(): Observable<InstructorResumen[]> {
    return this.http.get<InstructorResumen[]>(`${environment.apiUrl}/api/instructores`);
  }
}
