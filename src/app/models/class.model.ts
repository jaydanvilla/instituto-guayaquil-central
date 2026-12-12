// src/app/models/class.model.ts

/**
 * Interfaz que define la estructura de un Curso (Clase) en el Frontend.
 * Los nombres de las propiedades coinciden con el DTO CursoResponse del Backend.
 */
export interface Class {
  
  // Identificador único del curso en la base de datos.
  id: number;

  // Nombre oficial del curso (ej. "Fundamentos de la Restauración").
  nombre: string;

  // Descripción detallada del curso (opcional).
  descripcion?: string;

  // Categoría del curso. Mapea con el catálogo 'tipos_curso'.
  // Valores posibles: 'Fundamental', 'Complementario', 'Nuevo'.
  tipoCurso: string;

  // Día de la semana en que se imparte. Mapea con el catálogo 'dias_semana'.
  // Valores posibles: 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'.
  dia: string;

  // Lugar físico o virtual. Mapea con el catálogo 'ubicaciones'.
  // Ejemplo: 'Campus Guayaquil Central', 'Via Zoom'.
  ubicacion: string;

  // Hora de inicio del curso en formato "HH:mm:ss" (ej. "19:00:00").
  horaInicio: string;

  // Hora de finalización del curso en formato "HH:mm:ss" (ej. "20:00:00").
  horaFin: string;

  // Nombre completo del instructor asignado. Viene de la tabla 'instructores'.
  instructor: string;

  // Modalidad de asistencia. Viene de la tabla 'modalidades' a través del instructor.
  // Valores posibles: 'Presencial', 'Híbrida', 'Via Zoom'.
  modalidad: string;

  // URL de la imagen de portada del curso (opcional).
  imagenDetalleUrl?: string;
}