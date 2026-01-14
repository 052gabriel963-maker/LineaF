import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Persona } from '../models/persona.model';

@Injectable({
  providedIn: 'root'
})
export class PersonaService {
  private apiUrl = 'https://localhost:7227/api/Persona';

  constructor(private http: HttpClient) { }

  // Usaremos este nombre para obtener todos
  getPersonas(): Observable<Persona[]> {
    return this.http.get<Persona[]>(this.apiUrl);
  }

  getPersona(id: number): Observable<Persona> {
    return this.http.get<Persona>(`${this.apiUrl}/${id}`);
  }
  
  crear(persona: Persona): Observable<string> {
    return this.http.post(this.apiUrl, persona, { responseType: 'text' });
  }

  actualizar(id: number, persona: Persona): Observable<string> {
    return this.http.put(`${this.apiUrl}/${id}`, persona, { responseType: 'text' });
  }

  // Cambiado a 'eliminar' para que coincida con el componente
  eliminar(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' });
  }
}