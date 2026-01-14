import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Control } from '../models/control.model';

@Injectable({
  providedIn: 'root'
})
export class ControlService {
  // Ajusta el puerto según tu API de C#
  private apiUrl = 'https://localhost:7227/api/Control'; 

  constructor(private http: HttpClient) { }

  getControles(): Observable<Control[]> {
    return this.http.get<Control[]>(this.apiUrl);
  }

  crear(control: Control): Observable<string> {
    return this.http.post(this.apiUrl, control, { responseType: 'text' });
  }
}