import { Component, OnInit } from '@angular/core';
import { Historial } from 'src/app/models/historial.model';
import { HistorialService } from 'src/app/core/services/historial.service';

@Component({
  selector: 'app-historial',
  templateUrl: './historial.component.html',
  styleUrls: ['./historial.component.css']
})
export class HistorialComponent implements OnInit {

  public historial: Historial[] = [];
  public filtro: 'todos' | 'entrada' | 'salida' = 'todos';
  public errorMessage: string = '';

  constructor(private historialService: HistorialService) { }

  ngOnInit(): void {
    this.cargarHistorial();
  }

  cargarHistorial(): void {
    this.historialService.getHistorial().subscribe({
      next: (data) => this.historial = data,
      error: (err) => this.errorMessage = err.error?.mensaje || 'Error al cargar historial'
    });
  }

  cambiarFiltro(filtro: 'todos' | 'entrada' | 'salida'): void {
    this.filtro = filtro;

    if (filtro === 'todos') {
      this.cargarHistorial();
    } else {
      this.historialService.getHistorialByTipo(filtro).subscribe({
        next: (data) => this.historial = data,
        error: (err) => this.errorMessage = err.error?.mensaje || 'Error al filtrar historial'
      });
    }
  }
}