import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { UsuarioService } from '../../services/usuario'; 
import { ControlService } from '../../services/control'; 
import { Router, RouterModule } from '@angular/router';
import { Control } from '../../models/control.model';

@Component({
  selector: 'app-usuario-formulario',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './usuario-formulario.html'
})
export class UsuarioFormularioComponent implements OnInit {
  formUsuario: FormGroup;
  listaControles: Control[] = [];

  constructor(
    private fb: FormBuilder,
    private usuarioService: UsuarioService,
    private controlService: ControlService,
    private router: Router
  ) {
    // Definimos el formulario con los nombres exactos de tu DTO en C#
    this.formUsuario = this.fb.group({
      NombreUsuario: ['', [Validators.required]], 
      Contrasenia: ['', [Validators.required, Validators.minLength(4)]],
      IdControl: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    // Cargamos la lista de personal de control para el selector
    this.controlService.getControles().subscribe({
      next: (data) => {
        this.listaControles = data;
        console.log('Personal de control cargado correctamente');
      },
      error: (err) => {
        console.error('Error al obtener la lista de controles', err);
      }
    });
  }

guardar(): void {
  if (this.formUsuario.valid) {
    // 1. Obtenemos todos los valores del formulario
    const objetoFinal = this.formUsuario.value;

    // 2. Convertimos el ID a número directamente en el objeto
    objetoFinal.IdControl = Number(objetoFinal.IdControl);

    console.log("Enviando datos:", objetoFinal);

    // 3. Enviamos el objeto directamente
    this.usuarioService.crear(objetoFinal).subscribe({
      next: (res) => {
        alert("Usuario creado con éxito");
        this.router.navigate(['/usuarios']);
      },
      error: (err) => {
        console.error("Error del servidor:", err);
        alert("Error al guardar. Revisa que el nombre de usuario no exista.");
      }
    });
  }
}
}