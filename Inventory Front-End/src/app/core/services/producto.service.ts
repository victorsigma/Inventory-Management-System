import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MovimientoRequest, Producto, ProductoRequest } from 'src/app/models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private apiUrl = 'http://localhost:8080/productos';

  constructor(private http: HttpClient) { }

  public getAll(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.apiUrl);
  }

  public getAllActivos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.apiUrl}/activos`);
  }

  public getAllInactivos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.apiUrl}/inactivos`);
  } 

  public crear(dto: ProductoRequest): Observable<Producto> {
    return this.http.post<Producto>(this.apiUrl, dto);
  }

  public entrada(dto: MovimientoRequest): Observable<{message: string}> {
    return this.http.post<{message: string}>(`${this.apiUrl}/entrada`, dto);
  }

  public salida(dto: MovimientoRequest): Observable<{message: string}> {
    return this.http.post<{message: string}>(`${this.apiUrl}/salida`, dto);
  }

  public cambiarEstatus(id: number): Observable<{message: string}> {
    return this.http.put<{message: string}>(`${this.apiUrl}/${id}/estatus`, {});
  }
}
