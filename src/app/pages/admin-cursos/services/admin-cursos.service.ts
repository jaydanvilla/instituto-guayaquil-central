import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { CatalogService } from '../../../services/catalog.service';
import {
  CatalogoItem,
  Curso,
  CursoRequest,
  HorarioItem,
  InstructorResumen,
} from '../models/curso.model';

/**
 * Acceso HTTP del módulo de administración de cursos.
 *
 * Centraliza las llamadas a `/api/cursos` y reutiliza `CatalogService` para
 * los catálogos que alimentan los selectores del formulario.
 */
@Injectable({
  providedIn: 'root',
})
export class AdminCursosService {
  private readonly apiUrl = `${environment.apiUrl}/api/cursos`;

  constructor(
    private readonly http: HttpClient,
    private readonly catalogService: CatalogService,
  ) {}

  /** Lista todos los cursos con sus nombres de relación resueltos. */
  listar(): Observable<Curso[]> {
    return this.http.get<Curso[]>(this.apiUrl);
  }

  /** Crea un curso a partir de los IDs seleccionados en el formulario. */
  crear(curso: CursoRequest): Observable<Curso> {
    return this.http.post<Curso>(this.apiUrl, curso);
  }

  /** Actualiza un curso existente. */
  actualizar(id: number, curso: CursoRequest): Observable<Curso> {
    return this.http.put<Curso>(`${this.apiUrl}/${id}`, curso);
  }

  /** Elimina un curso por su ID. */
  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  /** Catálogo de tipos de curso. */
  listarTiposCurso(): Observable<CatalogoItem[]> {
    return this.catalogService.getTiposCurso();
  }

  /** Catálogo de días de la semana. */
  listarDias(): Observable<CatalogoItem[]> {
    return this.catalogService.getDias();
  }

  /** Catálogo de ubicaciones. */
  listarUbicaciones(): Observable<CatalogoItem[]> {
    return this.catalogService.getUbicaciones();
  }

  /** Catálogo de horarios de entrada/salida. */
  listarHorarios(): Observable<HorarioItem[]> {
    return this.catalogService.getHorarios();
  }

  /** Instructores disponibles para asignar a un curso. */
  listarInstructores(): Observable<InstructorResumen[]> {
    return this.catalogService.getInstructores();
  }
}
