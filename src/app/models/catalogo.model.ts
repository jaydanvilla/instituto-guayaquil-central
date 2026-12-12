/**
 * Modelos compartidos de los catálogos que expone el backend.
 *
 * Se centralizan aquí porque los usan varios módulos (admin y páginas públicas).
 */

/** Elemento genérico de catálogo (tipo de curso, día, ubicación, modalidad). */
export interface CatalogoItem {
  id: number;
  nombre: string;
  fechaCreacion?: string;
  fechaActualizacion?: string;
}

/** Horario de entrada/salida del catálogo. */
export interface HorarioItem {
  id: number;
  hora: string;
  fechaCreacion?: string;
  fechaActualizacion?: string;
}

/** Datos mínimos de un instructor tal como los devuelve `/api/instructores`. */
export interface InstructorResumen {
  id: number;
  nombres: string;
  fotoUrl: string | null;
  modalidadNombre: string;
  fechaCreacion?: string;
}
