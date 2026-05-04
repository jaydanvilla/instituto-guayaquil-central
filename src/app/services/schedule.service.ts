// src/app/services/schedule.service.ts

import { Injectable } from '@angular/core';
import { Class } from '../models/class.model';

@Injectable({
  providedIn: 'root'
})
export class ScheduleService {

  // Datos mock basados en el JPEG "Horario de Clases - Instituto Guayaquil Central"
  private classes: Class[] = [
    // MARTES
    {
      id: 1,
      name: 'Fundamentos de la Restauración',
      type: 'Fundamental',
      day: 'Martes',
      time: '19:00',
      modality: 'Híbrida',
      location: 'Campus Guayaquil Central',
      instructor: 'Francisco Palomeque',
      description: 'Curso fundamental sobre la restauración del evangelio.'
    },
    {
      id: 2,
      name: 'Enseñar a la manera del Salvador',
      type: 'Nuevo',
      day: 'Martes',
      time: '19:00',
      modality: 'Presencial',
      location: 'Campus Guayaquil Central',
      instructor: 'Aldo Casal',
      description: 'Aprende a enseñar como el Salvador.'
    },
    {
      id: 3,
      name: 'Jesucristo y su Evangelio Sempiterno',
      type: 'Fundamental',
      day: 'Martes',
      time: '20:00',
      modality: 'Presencial',
      location: 'Campus Guayaquil Central (Actividad Centro JAS)',
      instructor: 'Aldo Casal',
      description: 'Actividad especial del Centro JAS.'
    },

    // MIÉRCOLES
    {
      id: 4,
      name: 'Preparación Misional',
      type: 'Complementario',
      day: 'Miércoles',
      time: '07:00',
      modality: 'Presencial',
      location: 'Campus Guayaquil Central',
      instructor: 'Miguel Coronel',
      description: 'Prepárate para servir una misión.'
    },
    {
      id: 5,
      name: 'El Don Divino del Perdón',
      type: 'Complementario',
      day: 'Miércoles',
      time: '18:00',
      modality: 'Estaca',
      location: 'Estaca Durán Norte',
      instructor: 'Ernesto Vargas',
      description: 'Comprende el poder del perdón divino.'
    },
    {
      id: 6,
      name: 'Fundamentos de la Restauración',
      type: 'Fundamental',
      day: 'Miércoles',
      time: '18:00',
      modality: 'Estaca',
      location: 'Estaca Durán Norte',
      instructor: 'Eduardo Baldeón',
      description: 'Curso fundamental de restauración.'
    },
    {
      id: 7,
      name: 'Como en el cielo así también en la tierra II',
      type: 'Nuevo',
      day: 'Miércoles',
      time: '19:00',
      modality: 'Presencial',
      location: 'Campus Guayaquil Central',
      instructor: 'Aldo Casal (Jeffrey R. Holland)',
      description: 'Basado en las enseñanzas de Jeffrey R. Holland.'
    },

    // JUEVES
    {
      id: 8,
      name: 'La Fe no es Ciega',
      type: 'Complementario',
      day: 'Jueves',
      time: '19:00',
      modality: 'Presencial',
      location: 'Campus Guayaquil Central',
      instructor: 'Jean Paul Mayorga',
      description: 'Fortalece tu fe racional.'
    },
    {
      id: 9,
      name: 'Enseñanzas del Pdte. Dallin H. Oaks',
      type: 'Complementario',
      day: 'Jueves',
      time: '19:00',
      modality: 'Presencial',
      location: 'Campus Guayaquil Central',
      instructor: 'Luciano Morales',
      description: 'Estudio de las enseñanzas del presidente Oaks.'
    },
    {
      id: 10,
      name: 'Nuevo Testamento II',
      type: 'Complementario',
      day: 'Jueves',
      time: '19:00',
      modality: 'Presencial',
      location: 'Campus Guayaquil Central',
      instructor: 'Johnny Sánchez',
      description: 'Nuevo manual del Nuevo Testamento.'
    },
    {
      id: 11,
      name: 'Preparación Misional',
      type: 'Complementario',
      day: 'Jueves',
      time: '19:30',
      modality: 'Híbrida',
      location: 'Estaca Samborondón',
      instructor: 'Mafer De Romero',
      description: 'Preparación misional híbrida.'
    },
    {
      id: 12,
      name: 'Fundamentos de la Restauración',
      type: 'Fundamental',
      day: 'Jueves',
      time: '20:00',
      modality: 'Híbrida',
      location: 'Estaca Samborondón',
      instructor: 'David Pérez',
      description: 'Fundamentos de restauración.'
    },
    {
      id: 13,
      name: 'Preparación Misional',
      type: 'Complementario',
      day: 'Jueves',
      time: '19:00',
      modality: 'Zoom',
      location: 'Via Zoom',
      instructor: 'Noemí Vera',
      description: 'Preparación misional en línea.'
    },

    // VIERNES
    {
      id: 14,
      name: 'Las Parábolas de Jesús',
      type: 'Complementario',
      day: 'Viernes',
      time: '10:30',
      modality: 'Estaca',
      location: 'Estaca Durán Norte',
      instructor: 'Luis Pamilia',
      description: 'Estudio de las parábolas del Salvador.'
    },
    {
      id: 15,
      name: 'Fundamentos de la Restauración',
      type: 'Fundamental',
      day: 'Viernes',
      time: '11:00',
      modality: 'Presencial',
      location: 'Campus Guayaquil Central',
      instructor: 'Jorge Pimentel',
      description: 'Fundamentos de restauración.'
    },
    {
      id: 16,
      name: 'Técnicas para el estudio de las Escrituras',
      type: 'Complementario',
      day: 'Viernes',
      time: '19:00',
      modality: 'Presencial',
      location: 'Campus Guayaquil Central',
      instructor: 'Karla Guevara',
      description: 'Mejora tu estudio personal de las escrituras.'
    },
    {
      id: 17,
      name: 'Resiliencia Emocional',
      type: 'Complementario',
      day: 'Viernes',
      time: '19:30',
      modality: 'Presencial',
      location: 'Campus Guayaquil Central',
      instructor: 'Eddie y Silvia Pincay',
      description: 'Fortalece tu resiliencia emocional.'
    },
    {
      id: 18,
      name: 'Santos II: Ninguna Mano Impía',
      type: 'Complementario',
      day: 'Viernes',
      time: '20:00',
      modality: 'Zoom',
      location: 'Via Zoom',
      instructor: 'Abraham Morán',
      description: 'Historia de la Iglesia.'
    },
    {
      id: 19,
      name: 'El Don Divino del Perdón',
      type: 'Complementario',
      day: 'Viernes',
      time: '19:00',
      modality: 'Zoom',
      location: 'Via Zoom',
      instructor: 'Fabricio y Joyce López',
      description: 'El poder del perdón divino.'
    },

    // SÁBADO
    {
      id: 20,
      name: 'El Libro de Mormón I',
      type: 'Complementario',
      day: 'Sábado',
      time: '08:00',
      modality: 'Zoom',
      location: 'Via Zoom',
      instructor: 'Jesús Cobos',
      description: 'Introducción al Libro de Mormón.'
    },
    {
      id: 21,
      name: 'Enseñanzas y Doctrina del Libro de Mormón',
      type: 'Complementario',
      day: 'Sábado',
      time: '09:00',
      modality: 'Presencial',
      location: 'Campus Guayaquil Central',
      instructor: 'Diego Carrera',
      description: 'Doctrinas del Libro de Mormón.'
    },
    {
      id: 22,
      name: 'La Expiación Infinita',
      type: 'Complementario',
      day: 'Sábado',
      time: '09:30',
      modality: 'Presencial',
      location: 'Campus Guayaquil Central',
      instructor: 'Francisco Toapanta',
      description: 'Comprende la expiación de Cristo.'
    }
  ];

  // Obtener todas las clases
  getAllClasses(): Class[] {
    return this.classes;
  }

  // Obtener clases por día
  getClassesByDay(day: string): Class[] {
    return this.classes.filter(c => c.day === day);
  }

  // Obtener clases por tipo
  getClassesByType(type: string): Class[] {
    return this.classes.filter(c => c.type === type);
  }

  // Obtener clases por modalidad
  getClassesByModality(modality: string): Class[] {
    return this.classes.filter(c => c.modality === modality);
  }

  // Obtener todos los instructores únicos
  getAllInstructors(): string[] {
    const instructors = this.classes.map(c => c.instructor);
    return [...new Set(instructors)];
  }

  // Obtener clases por instructor
  getClassesByInstructor(instructorName: string): Class[] {
    return this.classes.filter(c => c.instructor === instructorName);
  }
}