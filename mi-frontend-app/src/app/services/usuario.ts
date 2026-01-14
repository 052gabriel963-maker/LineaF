import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../models/usuario.model';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  // Asegúrate de que este puerto coincida con el de tu WebAPI (ej: 7227 o 5000)
  private apiUrl = 'https://localhost:7227/api/Usuario';

  constructor(private http: HttpClient) { }

  // Obtener todos los usuarios (GET api/Usuario)
  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.apiUrl);
  }

  // Obtener un usuario por ID (GET api/Usuario/{id})
  getUsuarioPorId(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.apiUrl}/${id}`);
  }

crear(usuario: Usuario): Observable<string> {
  return this.http.post(this.apiUrl, usuario, { responseType: 'text' });
}

  // Actualizar usuario (PUT api/Usuario/{id})
  actualizar(id: number, usuario: Usuario): Observable<string> {
    return this.http.put(`${this.apiUrl}/${id}`, usuario, { responseType: 'text' });
  }

  // Eliminar usuario (DELETE api/Usuario/{id})
  eliminar(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' });
  }

  // Validar credenciales (Opcional - para Login posterior)
  validarUsuario(credenciales: any): Observable<boolean> {
    return this.http.post<boolean>(`${this.apiUrl}/validar`, credenciales);
  }
}