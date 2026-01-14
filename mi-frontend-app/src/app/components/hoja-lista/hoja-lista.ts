import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HojaRutaService } from '../../services/hoja-ruta';
import { HojaRuta } from '../../models/hoja-ruta.model';

@Component({
  selector: 'app-hoja-lista',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './hoja-lista.html'
})
export class HojaListaComponent implements OnInit {
  listaHojas: HojaRuta[] = [];

  constructor(private hojaService: HojaRutaService) {}

  ngOnInit(): void {
    this.cargarHojas();
  }

  cargarHojas(): void {
    this.hojaService.getHojas().subscribe({
      next: (data) => {
        this.listaHojas = data;
        console.log("Hojas cargadas:", data);
      },
      error: (err) => console.error("Error al cargar hojas", err)
    });
  }

  eliminar(id: number | undefined): void {
    if (id && confirm('¿Estás seguro de eliminar esta hoja de ruta?')) {
      this.hojaService.eliminar(id).subscribe(() => {
        this.cargarHojas(); // Recargar la lista tras eliminar
      });
    }
  }
}