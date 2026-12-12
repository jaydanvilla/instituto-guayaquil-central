import { CatalogoItem, HorarioItem, InstructorResumen } from '../../../models/catalogo.model';

/**
 * Curso tal como lo devuelve `GET /api/cursos`.
 *
 * El backend resuelve los nombres de las relaciones (tipo, día, ubicación,
 * instructor y modalidad), por eso todos llegan como texto.
 */
export interface Curso {
  id: number;
  nombre: string;
  descripcion?: string;
  imagenDetalleUrl?: string;
  tipoCurso: string;
  dia: string;
  ubicacion: string;
  horaInicio: string;
  horaFin: string;
  instructor: string;
  modalidad: string;
  fechaCreacion?: string;
}

/**
 * Datos que espera `POST /api/cursos` y `PUT /api/cursos/{id}`.
 *
 * Los IDs son `null` mientras el formulario está vacío y se envían como
 * números al guardar; el backend valida que no falte ninguno.
 */
export interface CursoRequest {
  nombre: string;
  descripcion?: string;
  imagenDetalleUrl?: string;
  tipoCursoId: number | null;
  diaId: number | null;
  ubicacionId: number | null;
  horaInicioId: number | null;
  horaFinId: number | null;
  instructorId: number | null;
}

export type { CatalogoItem, HorarioItem, InstructorResumen };
