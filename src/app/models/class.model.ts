// src/app/models/class.model.ts

export interface Class {
  id: number;
  name: string;
  type: 'Fundamental' | 'Complementario' | 'Nuevo';
  day: 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado';
  time: string;
  modality: 'Presencial' | 'Híbrida' | 'Zoom' | 'Estaca';
  location: string;
  instructor: string;
  description?: string;
}