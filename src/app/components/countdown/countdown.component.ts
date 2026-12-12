import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-countdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './countdown.component.html',
  styleUrls: ['./countdown.component.css']
})
export class CountdownComponent implements OnInit, OnDestroy {
  days: number = 0;
  hours: number = 0;
  minutes: number = 0;
  seconds: number = 0;
  private intervalId: any;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.startCountdown();
  }

  ngOnDestroy() {
    // Limpiamos el intervalo para evitar fugas de memoria al salir del componente
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private startCountdown() {
    // Ejecución inmediata para no esperar 1 segundo en la primera carga
    this.updateCountdown();
    
    // Actualizamos cada segundo
    this.intervalId = setInterval(() => {
      this.updateCountdown();
    }, 1000);
  }

  private updateCountdown() {
    const now = new Date();
    // Fecha objetivo: 28 de abril de 2026, 00:00:00
    const targetDate = new Date(2026, 3, 28, 0, 0, 0);
    const distance = targetDate.getTime() - now.getTime();

    // Si la fecha ya pasó, detenemos el contador en 0
    if (distance <= 0) {
      this.days = 0;
      this.hours = 0;
      this.minutes = 0;
      this.seconds = 0;
      if (this.intervalId) {
        clearInterval(this.intervalId);
      }
      return;
    }

    // Cálculos matemáticos para obtener días, horas, minutos y segundos
    this.days = Math.floor(distance / (1000 * 60 * 60 * 24));
    this.hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    this.minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    this.seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Forzamos la detección de cambios en Angular
    this.cdr.detectChanges();
  }
}