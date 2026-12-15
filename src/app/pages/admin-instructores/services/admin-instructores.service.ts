import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { CatalogService } from '../../../services/catalog.service';
import { Instructor, InstructorRequest, ModalidadItem } from '../models/instructor.model';

/**
 * Acceso HTTP del módulo de administración de instructores.
 *
 * Incluye el alta, la eliminación y la subida de la foto de perfil mediante
 * `multipart/form-data`.
 */
@Injectable({
  providedIn: 'root',
})
export class AdminInstructoresService {
  private readonly apiUrl = `${environment.apiUrl}/api/instructores`;

  constructor(
    private readonly http: HttpClient,
    private readonly catalogService: CatalogService,
  ) {}

  /** Lista todos los instructores. */
  listar(): Observable<Instructor[]> {
    return this.http.get<Instructor[]>(this.apiUrl);
  }

  /** Crea un instructor sin foto. */
  crear(instructor: InstructorRequest): Observable<Instructor> {
    return this.http.post<Instructor>(this.apiUrl, instructor);
  }

  /** Actualiza los datos de un instructor existente. */
  actualizar(id: number, instructor: InstructorRequest): Observable<Instructor> {
    return this.http.put<Instructor>(`${this.apiUrl}/${id}`, instructor);
  }

  /** Sube la foto de un instructor ya creado. */
  subirFoto(id: number, archivo: File): Observable<Instructor> {
    const formData = new FormData();
    formData.append('file', archivo);
    return this.http.post<Instructor>(`${this.apiUrl}/${id}/foto`, formData);
  }

  /** Actualiza la foto de un instructor existente. */
  actualizarFoto(id: number, archivo: File): Observable<Instructor> {
    const formData = new FormData();
    formData.append('file', archivo);
    return this.http.put<Instructor>(`${this.apiUrl}/${id}/foto`, formData);
  }

  /** Elimina un instructor por su ID. */
  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  /** Catálogo de modalidades para el selector del formulario. */
  listarModalidades(): Observable<ModalidadItem[]> {
    return this.catalogService.getModalidades();
  }
}
