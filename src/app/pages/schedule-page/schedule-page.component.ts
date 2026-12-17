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
   * Genera e imprime el calendario en 1 hoja con diseño institucional ejecutivo.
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
        @page {
          size: landscape;
          margin: 0;
        }
        body {
          font-family: 'Segoe UI', Arial, sans-serif;
          padding: 9mm 11mm;
          background: white;
          color: #0f172a;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .print-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
          padding-bottom: 8px;
          border-bottom: 2.5px solid #0f172a;
        }
        .brand-box {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .brand-badge {
          background: #0f172a;
          color: #fbbf24;
          border: 1.5px solid #d97706;
          font-weight: 900;
          font-size: 13px;
          padding: 5px 8px;
          border-radius: 6px;
          letter-spacing: 0.06em;
        }
        .brand-title h1 {
          color: #0f172a;
          font-size: 17px;
          font-weight: 800;
          line-height: 1.1;
        }
        .brand-title p {
          color: #64748b;
          font-size: 9px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          margin-top: 2px;
        }
        .header-pill {
          background: #fef3c7;
          color: #92400e;
          border: 1px solid #f59e0b;
          padding: 4px 12px;
          border-radius: 999px;
          font-size: 10px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .print-calendar-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 8.5px;
          table-layout: fixed;
        }
        .print-calendar-table th {
          background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%) !important;
          color: #ffffff !important;
          padding: 6px 4px;
          border: 1px solid #cbd5e1;
          text-align: center;
          font-size: 9.5px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .print-calendar-table th:first-child {
          width: 52px;
          color: #fbbf24 !important;
        }
        .print-calendar-table td {
          border: 1px solid #cbd5e1;
          padding: 4px 5px;
          vertical-align: top;
          break-inside: avoid;
        }
        .print-hour {
          background-color: #f1f5f9 !important;
          font-weight: 800;
          text-align: center;
          vertical-align: middle !important;
          color: #0f172a;
          font-size: 9px;
        }
        .print-class {
          margin-bottom: 3px;
          padding: 3px 5px;
          border-radius: 4px;
          border-left: 3px solid #d97706;
          background-color: #fffbeb !important;
        }
        .print-class.cat-fundamental {
          border-left-color: #2563eb;
          background-color: #eff6ff !important;
        }
        .print-class.cat-complementario {
          border-left-color: #059669;
          background-color: #ecfdf5 !important;
        }
        .print-class.cat-nuevo {
          border-left-color: #d97706;
          background-color: #fffbeb !important;
        }
        .print-class:last-child {
          margin-bottom: 0;
        }
        .print-class strong {
          display: block;
          font-size: 8.5px;
          color: #0f172a;
          line-height: 1.15;
          margin-bottom: 1px;
        }
        .print-class small {
          display: block;
          font-size: 7.5px;
          color: #475569;
          line-height: 1.15;
        }
        .print-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 8px;
          padding-top: 6px;
          border-top: 1px solid #e2e8f0;
          font-size: 8px;
          color: #64748b;
        }
        .legend {
          display: flex;
          gap: 12px;
          font-weight: 700;
          color: #334155;
        }
        .legend span {
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        .dot {
          width: 7px;
          height: 7px;
          border-radius: 2px;
          display: inline-block;
        }
      </style>
    </head>
    <body>
      <div class="print-header">
        <div class="brand-box">
          <div class="brand-badge">IGC</div>
          <div class="brand-title">
            <h1>Instituto Guayaquil Central</h1>
            <p>Oferta Académica • Martes a Sábado</p>
          </div>
        </div>
        <div class="header-pill">Horario Semanal</div>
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
          const catClass =
            c.tipoCurso === 'Fundamental'
              ? 'cat-fundamental'
              : c.tipoCurso === 'Complementario'
                ? 'cat-complementario'
                : 'cat-nuevo';
          cellContent += `<div class="print-class ${catClass}"><strong>${c.nombre}</strong><small>${c.instructor}</small><small>${c.ubicacion}</small></div>`;
        }
        tableHTML += `<td>${cellContent}</td>`;
      }
      tableHTML += `</tr>`;
    }

    tableHTML += `
        </tbody>
      </table>

      <div class="print-footer">
        <div class="legend">
          <span><i class="dot" style="background:#2563eb;"></i> Fundamental</span>
          <span><i class="dot" style="background:#059669;"></i> Complementario</span>
          <span><i class="dot" style="background:#d97706;"></i> Nuevo</span>
        </div>
        <div><strong>#IRGuayaquilCentral</strong> • Instituto Guayaquil Central</div>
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