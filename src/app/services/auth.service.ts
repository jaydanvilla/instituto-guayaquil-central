import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

/** Respuesta que devuelve `POST /api/auth/login`. */
interface LoginResponse {
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/api/auth`;

  constructor(private http: HttpClient) {}

  /**
   * Envía las credenciales al backend y guarda el token si es exitoso.
   */
  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, { username, password }).pipe(
      tap((response) => {
        // Guardamos el token y el nombre de usuario en el localStorage
        localStorage.setItem('token', response.token);
        localStorage.setItem('username', username);
      })
    );
  }

  /**
   * Elimina el token del localStorage (Cerrar Sesión).
   */
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
  }

  /**
   * Verifica si el usuario está logueado (si tiene un token).
   */
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  /**
   * Comprueba si el JWT guardado ya expiró.
   *
   * Decodifica el payload en el cliente (sin validar la firma, eso lo hace el backend)
   * para no permitir el acceso a pantallas admin con un token vencido.
   * Devuelve `true` también cuando no hay token o está mal formado.
   */
  isTokenExpired(token: string | null = this.getToken()): boolean {
    if (!token) {
      return true;
    }

    try {
      const payload = this.decodificarPayload(token);
      if (!payload) {
        return true;
      }

      const exp = payload['exp'];

      // Si el token no trae exp, no se puede evaluar aquí; se deja pasar y el
      // backend responderá 401 si corresponde (el interceptor redirige al login).
      if (typeof exp !== 'number') {
        return false;
      }

      return Date.now() >= exp * 1000;
    } catch {
      return true;
    }
  }

  /**
   * Obtiene el token guardado.
   */
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  /**
   * Decodifica la parte de payload de un JWT (base64url) sin verificar la firma.
   */
  private decodificarPayload(token: string): Record<string, unknown> | null {
    const partes = token.split('.');
    if (partes.length < 2) {
      return null;
    }

    const base64 = partes[1].replace(/-/g, '+').replace(/_/g, '/');
    const relleno = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    return JSON.parse(atob(relleno)) as Record<string, unknown>;
  }
}
