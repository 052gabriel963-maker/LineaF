import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Chofer } from '../models/chofer.model';

@Injectable({
  providedIn: 'root'
})
export class ChoferService {
  private apiUrl = 'https://localhost:7227/api/Chofer';

  constructor(private http: HttpClient) { }

  // GET ALL - Obtener todos los choferes
  getChoferes(): Observable<Chofer[]> {
    return this.http.get<Chofer[]>(this.apiUrl);
  }

  // GET BY ID - Obtener uno solo
  getChofer(id: number): Observable<Chofer> {
    return this.http.get<Chofer>(`${this.apiUrl}/${id}`);
  }

  // POST - Crear un nuevo chofer
  crear(chofer: Chofer): Observable<string> {
    return this.http.post(this.apiUrl, chofer, { responseType: 'text' });
  }

  // PUT - Actualizar chofer existente
  actualizar(id: number, chofer: Chofer): Observable<string> {
    return this.http.put(`${this.apiUrl}/${id}`, chofer, { responseType: 'text' });
  }

  // DELETE - Eliminar chofer
  eliminar(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' });
  }
}