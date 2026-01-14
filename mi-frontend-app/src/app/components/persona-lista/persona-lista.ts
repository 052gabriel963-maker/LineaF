import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PersonaService } from '../../services/persona';
import { Persona } from '../../models/persona.model';

@Component({
  selector: 'app-persona-lista',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './persona-lista.html',
  styleUrl: './persona-lista.css'
})
export class PersonaListaComponent implements OnInit {
  listaPersonas: Persona[] = [];

  constructor(private personaService: PersonaService) {}

  ngOnInit(): void {
    this.obtenerPersonas();
  }

  obtenerPersonas(): void {
    // 👈 Cambiado a getPersonas() que devuelve el array completo
    this.personaService.getPersonas().subscribe({
      next: (data) => {
        this.listaPersonas = data;
      },
      error: (err) => console.error('Error al obtener personas:', err)
    });
  }

  borrarPersona(id: number | undefined): void {
    if (id === undefined) {
      alert('ID no válido');
      return;
    }

    if (confirm('¿Deseas eliminar este registro?')) {
      // 👈 Cambiado a .eliminar(id) para que coincida con el servicio
      this.personaService.eliminar(id).subscribe({
        next: (mensaje) => {
          alert(mensaje); 
          this.obtenerPersonas(); 
        },
        error: (err) => {
          console.error('Error al eliminar:', err);
          alert('Error al intentar eliminar');
        }
      });
    }
  }
}