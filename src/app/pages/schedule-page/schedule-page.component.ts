import { Component, OnInit,ChangeDetectorRef  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ScheduleService } from '../../services/schedule.service';
import { Class } from '../../models/class.model';
import { ClassCardComponent } from '../../components/class-card/class-card.component';
import { ClassModalComponent } from '../../components/class-modal/class-modal.component';

@Component({
  selector: 'app-schedule-page',
  standalone: true,
  imports: [CommonModule, FormsModule, ClassCardComponent, ClassModalComponent],
  templateUrl: './schedule-page.component.html',
  styleUrls: ['./schedule-page.component.css'],
})
export class SchedulePageComponent implements OnInit {
  selectedClassForModal: Class | null = null;
  showModal: boolean = false;

  allClasses: Class[] = [];
  filteredClasses: Class[] = [];

  selectedDay: string = 'todos';
  days: string[] = ['todos', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

  searchText: string = '';
  viewMode: string = 'cards'; // cards, table, calendar

  constructor(
  private scheduleService: ScheduleService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit() {
    // Nos suscribimos al servicio para obtener los datos del backend
    this.scheduleService.getAllClasses().subscribe({
    next: (data) => {
      this.allClasses = data;
      this.applyFilters();
      this.cdr.detectChanges();
    },
    error: (err) => {
      console.error('Error cargando las clases:', err);
    }
  });
  }

  /**
   * Aplica los filtros de día y búsqueda a la lista de clases.
   */
  applyFilters() {
    let result = [...this.allClasses];

    // Filtro por día
    if (this.selectedDay !== 'todos') {
      result = result.filter((c) => c.dia === this.selectedDay);
    }

    // Filtro por texto (búsqueda)
    if (this.searchText.trim()) {
      const searchLower = this.searchText.toLowerCase();
      result = result.filter(
        (c) =>
          c.nombre.toLowerCase().includes(searchLower) ||
          c.instructor.toLowerCase().includes(searchLower) ||
          c.ubicacion.toLowerCase().includes(searchLower),
      );
    }

    // Ordenamos por hora de inicio
    result.sort((a, b) => a.horaInicio.localeCompare(b.horaInicio));
    this.filteredClasses = result;
  }

  onDayChange() {
    this.applyFilters();
  }

  onSearchChange() {
    this.applyFilters();
  }

  changeViewMode(mode: string) {
    this.viewMode = mode;
  }

  openClassModal(classItem: Class) {
    this.selectedClassForModal = classItem;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.selectedClassForModal = null;
  }

  /**
   * Obtiene las clases de un día y hora específicos (para la vista de calendario).
   */
  getClassesByDayTime(dia: string, hora: string): Class[] {
    return this.filteredClasses.filter((c) => c.dia === dia && c.horaInicio === hora);
  }

  /**
   * Obtiene las horas únicas de las clases filtradas (para las filas del calendario).
   */
  getUniqueHours(): string[] {
    const hours = [...new Set(this.filteredClasses.map((c) => c.horaInicio))];
    return hours.sort((a, b) => a.localeCompare(b));
  }

  getDaysOrder(): string[] {
    return ['Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  }

  /**
   * Genera e imprime el calendario en una nueva ventana con formato profesional.
   */
  printCalendar() {
    const hours = this.getUniqueHours();
    const days = ['Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

    let tableHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Horario Semanal - Instituto Guayaquil Central</title>
      <meta charset="UTF-8">
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Arial, sans-serif; padding: 20px; background: white; }
        @media print { body { padding: 0; margin: 0; } @page { size: landscape; margin: 1cm; } }
        .print-header { text-align: center; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 2px solid #0A3D5E; }
        .print-header h1 { color: #0A3D5E; font-size: 24px; margin-bottom: 5px; }
        .print-header h2 { color: #333; font-size: 18px; margin-bottom: 10px; }
        .print-header p { color: #666; font-size: 12px; margin: 2px 0; }
        .print-calendar-table { width: 100%; border-collapse: collapse; font-size: 9px; }
        .print-calendar-table th { background-color: #0A3D5E; color: white; padding: 8px; border: 1px solid #ccc; text-align: center; }
        .print-calendar-table td { border: 1px solid #ccc; padding: 6px; vertical-align: top; height: 60px; }
        .print-hour { background-color: #f0f0f0; font-weight: bold; text-align: center; width: 50px; }
        .print-class { margin-bottom: 4px; padding: 2px; }
        .print-footer { text-align: center; margin-top: 20px; padding-top: 10px; border-top: 1px solid #ccc; font-size: 9px; color: #666; }
      </style>
    </head>
    <body>
      <div class="print-header">
        <h1>Instituto Guayaquil Central</h1>
        <h2>Horario Semanal - Período #2 2026</h2>
        <p>Inicio de clases: 28 de abril | Martes a Sábado</p>
        <p>Fecha de impresión: ${new Date().toLocaleDateString()}</p>
      </div>
      <table class="print-calendar-table">
        <thead>
          <tr><th>Hora</th><th>Martes</th><th>Miércoles</th><th>Jueves</th><th>Viernes</th><th>Sábado</th></tr>
        </thead>
        <tbody>
  `;

    for (const hour of hours) {
      tableHTML += `<tr><td class="print-hour">${hour}</td>`;
      for (const day of days) {
        const classes = this.getClassesByDayTime(day, hour);
        let cellContent = '';
        for (const c of classes) {
          cellContent += `<div class="print-class"><strong>${c.nombre}</strong><br/><small>${c.instructor}</small><br/><small>${c.ubicacion}</small></div>`;
        }
        tableHTML += `<td>${cellContent}</td>`;
      }
      tableHTML += `</tr>`;
    }

    tableHTML += `
        </tbody>
      </table>
      <div class="print-footer">
        <p>#IRGuayaquilCentral | Instituto Guayaquil Central - Año Lectivo 2026</p>
      </div>
    </body>
    </html>
  `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(tableHTML);
      printWindow.document.close();
      printWindow.print();
    }
  }
}