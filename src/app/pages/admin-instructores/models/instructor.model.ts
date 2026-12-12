import { CatalogoItem, InstructorResumen } from '../../../models/catalogo.model';

/** Instructor tal como lo devuelve `GET /api/instructores`. */
export type Instructor = InstructorResumen;

/** Datos que espera `POST /api/instructores` y `PUT /api/instructores/{id}`. */
export interface InstructorRequest {
  nombres: string;
  fotoUrl?: string | null;
  modalidadId: number | null;
}

/** Elemento del catálogo de modalidades. */
export type { CatalogoItem as ModalidadItem };
