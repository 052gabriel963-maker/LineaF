import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ControlService } from '../../services/control';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-control-formulario',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './control-formulario.html'
})
export class ControlFormularioComponent {
  formControl: FormGroup;

  constructor(private fb: FormBuilder, private service: ControlService, private router: Router) {
    this.formControl = this.fb.group({
      nombre: ['', Validators.required],
      apellidos: ['', Validators.required],
      numeroCI: ['', Validators.required],
      numeroCelular: [null, [Validators.required, Validators.min(1000000)]],
      pais: ['', Validators.required],
      ciudad: ['', Validators.required]
    });
  }

  guardar(): void {
    if (this.formControl.valid) {
      this.service.crear(this.formControl.value).subscribe({
        next: () => {
          alert('Personal de Control registrado');
          this.router.navigate(['/controles']);
        },
        error: (err) => alert('Error al guardar')
      });
    }
  }
}