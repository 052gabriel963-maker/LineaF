import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChoferService } from '../../services/chofer'; // 👈 Verifica que termine en .service
import { Chofer } from '../../models/chofer.model';
import { RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-chofer-lista',
  standalone: true,
  // ⚠️ IMPORTANTE: Agregamos RouterModule aquí para que funcionen los enlaces en el HTML
  imports: [CommonModule, RouterModule], 
  templateUrl: './chofer-lista.html'
})
export class ChoferListaComponent implements OnInit {
  listaChoferes: Chofer[] = [];

  constructor(private choferService: ChoferService) {}

  ngOnInit(): void {
    this.cargarChoferes();
  }

  cargarChoferes(): void {
    this.choferService.getChoferes().subscribe({
      next: (data) => {
        this.listaChoferes = data;
        console.log('Choferes cargados:', data);
      },
      error: (err) => console.error('Error al cargar choferes', err)
    });
  }

  borrarChofer(id: number | undefined): void {
    // Usamos idPersona porque Chofer hereda de Persona en tu backend
    if (id && confirm('¿Estás seguro de que deseas eliminar este chofer?')) {
      this.choferService.eliminar(id).subscribe({
        next: (res) => {
          alert(res); // Muestra el mensaje de éxito del backend
          this.cargarChoferes(); // Recarga la tabla
        },
        error: (err) => {
          console.error('Error al eliminar:', err);
          alert('Hubo un error al intentar eliminar el registro');
        }
      });
    } else if (!id) {
      alert('No se puede eliminar: ID no válido');
    }
  }
}