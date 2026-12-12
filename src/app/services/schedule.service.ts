import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { Class } from '../models/class.model';
import { environment } from '../../environments/environment';

/**
 * Respuesta cruda de `GET /api/cursos`.
 *
 * Se declara localmente para no acoplar el servicio público al modelo del
 * módulo de administración.
 */
interface CursoBackend {
  id: number;
  nombre: string;
  descripcion?: string | null;
  imagenDetalleUrl?: string | null;
  tipoCurso: string;
  dia: string;
  ubicacion: string;
  horaInicio: string;
  horaFin?: string | null;
  instructor: string;
  modalidad?: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class ScheduleService {
  private readonly apiUrl = `${environment.apiUrl}/api/cursos`;

  constructor(private readonly http: HttpClient) {}

  /**
   * Obtiene todas las clases desde el Backend y las mapea a la interfaz Class.
   */
  getAllClasses(): Observable<Class[]> {
    return this.http.get<CursoBackend[]>(this.apiUrl).pipe(
      map((cursos) => cursos.map((curso) => this.mapearCurso(curso))),
    );
  }

  /**
   * Filtra las clases por día. (Se hace en el frontend para no saturar el backend).
   */
  getClassesByDay(dia: string): Observable<Class[]> {
    return this.getAllClasses().pipe(
      map((classes) => classes.filter((c) => c.dia === dia)),
    );
  }

  /**
   * Filtra las clases por tipo de curso.
   */
  getClassesByType(tipo: string): Observable<Class[]> {
    return this.getAllClasses().pipe(
      map((classes) => classes.filter((c) => c.tipoCurso === tipo)),
    );
  }

  /**
   * Filtra las clases por modalidad.
   */
  getClassesByModality(modalidad: string): Observable<Class[]> {
    return this.getAllClasses().pipe(
      map((classes) => classes.filter((c) => c.modalidad === modalidad)),
    );
  }

  /**
   * Obtiene todos los nombres de instructores únicos.
   */
  getAllInstructors(): Observable<string[]> {
    return this.getAllClasses().pipe(
      map((classes) => {
        const instructors = classes.map((c) => c.instructor);
        return [...new Set(instructors)];
      }),
    );
  }

  /**
   * Filtra las clases por instructor.
   */
  getClassesByInstructor(instructorName: string): Observable<Class[]> {
    return this.getAllClasses().pipe(
      map((classes) => classes.filter((c) => c.instructor === instructorName)),
    );
  }

  /**
   * Mapea la respuesta del Backend a la interfaz Class.
   * Aquí se ajustan los tipos de datos (ej. de "19:00:00" a "19:00").
   */
  private mapearCurso(cursoBackend: CursoBackend): Class {
    return {
      id: cursoBackend.id,
      nombre: cursoBackend.nombre,
      descripcion: cursoBackend.descripcion ?? undefined,
      tipoCurso: cursoBackend.tipoCurso,
      dia: cursoBackend.dia,
      horaInicio: cursoBackend.horaInicio ? cursoBackend.horaInicio.substring(0, 5) : '',
      horaFin: cursoBackend.horaFin ? cursoBackend.horaFin.substring(0, 5) : '',
      ubicacion: cursoBackend.ubicacion,
      instructor: cursoBackend.instructor,
      modalidad: cursoBackend.modalidad ?? '',
      imagenDetalleUrl: cursoBackend.imagenDetalleUrl ?? undefined,
    };
  }
}
