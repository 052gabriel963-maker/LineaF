import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HojaRutaService } from '../../services/hoja-ruta';
import { UsuarioService } from '../../services/usuario';
import { ChoferService } from '../../services/chofer'; // Asumiendo que existe
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hoja-formulario',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './hoja-formulario.html'
})
export class HojaFormularioComponent implements OnInit {
  formHoja: FormGroup;
  listaUsuarios: any[] = [];
  listaChoferes: any[] = [];

  constructor(
    private fb: FormBuilder,
    private hojaService: HojaRutaService,
    private usuarioService: UsuarioService,
    private choferService: ChoferService,
    private router: Router
  ) {
    this.formHoja = this.fb.group({
      Monto: [0, [Validators.required, Validators.min(1)]],
      IdUsuario: ['', [Validators.required]],
      IdChofer: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.usuarioService.getUsuarios().subscribe(data => this.listaUsuarios = data);
    this.choferService.getChoferes().subscribe(data => this.listaChoferes = data);
  }

  guardar(): void {
    if (this.formHoja.valid) {
      // Creamos el payload limpio para C#
      const payload = {
        Monto: Number(this.formHoja.value.Monto),
        IdUsuario: parseInt(this.formHoja.value.IdUsuario, 10),
        IdChofer: parseInt(this.formHoja.value.IdChofer, 10),
        FechaRegistro: new Date()
      };

      this.hojaService.crear(payload).subscribe({
        next: (res) => {
          alert(res);
          this.router.navigate(['/hojas']);
        },
        error: (err) => {
          console.error("Error 400 detallado:", err.error);
          alert("Error al registrar Hoja de Ruta.");
        }
      });
    }
  }
}