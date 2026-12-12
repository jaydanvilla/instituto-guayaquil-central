import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { EstadoSolicitud, SolicitudContacto } from '../models/solicitud-contacto.model';

/**
 * Acceso HTTP del módulo de administración de mensajes de contacto.
 *
 * La lectura y la gestión requieren JWT; el interceptor lo agrega de forma
 * automática a cada petición.
 */
@Injectable({
  providedIn: 'root',
})
export class AdminContactoService {
  private readonly apiUrl = `${environment.apiUrl}/api/contacto`;

  constructor(private readonly http: HttpClient) {}

  /** Lista todas las solicitudes de contacto. */
  listar(): Observable<SolicitudContacto[]> {
    return this.http.get<SolicitudContacto[]>(this.apiUrl);
  }

  /** Cambia el estado de una solicitud (por ejemplo, a "Contactado"). */
  cambiarEstado(id: number, estado: EstadoSolicitud): Observable<SolicitudContacto> {
    return this.http.patch<SolicitudContacto>(`${this.apiUrl}/${id}/estado`, { estado });
  }

  /** Elimina una solicitud por su ID. */
  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
