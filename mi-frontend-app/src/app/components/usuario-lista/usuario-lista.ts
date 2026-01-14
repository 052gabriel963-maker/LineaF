import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UsuarioService } from '../../services/usuario';
import { Usuario } from '../../models/usuario.model';

@Component({
  selector: 'app-usuario-lista',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './usuario-lista.html'
})
export class UsuarioListaComponent implements OnInit {
  listaUsuarios: Usuario[] = [];

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.usuarioService.getUsuarios().subscribe({
      next: (data) => {
        this.listaUsuarios = data;
        console.log('Usuarios con control:', data); // Para verificar en consola
      },
      error: (err) => console.error('Error al cargar usuarios', err)
    });
  }

  eliminar(id: number | undefined): void {
    if (id && confirm('¿Está seguro de eliminar esta cuenta de usuario?')) {
      this.usuarioService.eliminar(id).subscribe({
        next: (res) => {
          alert(res);
          this.cargarUsuarios(); // Refrescar tabla
        },
        error: (err) => alert('No se pudo eliminar el usuario')
      });
    }
  }
}