/** Estados que maneja el panel de administración para una solicitud. */
export type EstadoSolicitud = 'Pendiente' | 'Contactado';

/** Solicitud de contacto tal como la devuelve `GET /api/contacto`. */
export interface SolicitudContacto {
  id: number;
  nombre: string;
  correo: string;
  mensaje: string | null;
  estado: string;
  fechaRegistro: string;
}
