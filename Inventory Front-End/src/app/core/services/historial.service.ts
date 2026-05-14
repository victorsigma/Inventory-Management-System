import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Historial } from 'src/app/models/historial.model';

@Injectable({
  providedIn: 'root'
})
export class HistorialService {

  private apiUrl = 'http://localhost:8080/historial';

  constructor(private http: HttpClient) { }

  public getHistorial(): Observable<Historial[]> {
    return this.http.get<Historial[]>(this.apiUrl);
  }

  public getHistorialByTipo(tipo: 'entrada' | 'salida'): Observable<Historial[]> {
    return this.http.get<Historial[]>(`${this.apiUrl}/filtro?tipo=${tipo}`);
  }
}
