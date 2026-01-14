import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HojaRuta } from '../models/hoja-ruta.model';

@Injectable({
  providedIn: 'root'
})
export class HojaRutaService {
  private apiUrl = 'https://localhost:7227/api/HojaRuta'; // Ajusta tu puerto

  constructor(private http: HttpClient) { }

  getHojas(): Observable<HojaRuta[]> {
    return this.http.get<HojaRuta[]>(this.apiUrl);
  }

  crear(hoja: any): Observable<string> {
    return this.http.post(this.apiUrl, hoja, { responseType: 'text' });
  }

  eliminar(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' });
  }
}