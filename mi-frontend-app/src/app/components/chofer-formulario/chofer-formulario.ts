import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ChoferService } from '../../services/chofer';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-chofer-formulario',
  standalone: true,
  // Importamos ReactiveFormsModule para el formulario y RouterModule para el botón cancelar
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './chofer-formulario.html',
  styleUrl: './chofer-formulario.css' // Asegúrate de que el archivo existe o quita esta línea
})
export class ChoferFormularioComponent implements OnInit {
  formChofer: FormGroup;
  idChofer?: number;

  constructor(
    private fb: FormBuilder,
    private choferService: ChoferService,
    private router: Router,
    private route: ActivatedRoute // Para detectar si estamos editando
  ) {
    // Inicializamos el formulario con las propiedades de tu modelo Persona
    this.formChofer = this.fb.group({
      nombre: ['', [Validators.required]],
      apellidos: ['', [Validators.required]],
      numeroCI: ['', [Validators.required]],
      numeroCelular: [null, [Validators.required, Validators.min(1000000)]], // numeroCelular es number
      pais: ['', [Validators.required]],
      ciudad: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    // Verificamos si la ruta trae un ID (para el caso de Editar)
    this.idChofer = Number(this.route.snapshot.paramMap.get('id'));
    if (this.idChofer) {
      this.cargarDatosParaEditar(this.idChofer);
    }
  }

  cargarDatosParaEditar(id: number): void {
    // Si tienes un método getPorId en tu servicio, lo usamos aquí
    this.choferService.getChoferes().subscribe(choferes => {
      const chofer = choferes.find(c => c.idPersona === id);
      if (chofer) {
        this.formChofer.patchValue(chofer);
      }
    });
  }

  guardarChofer(): void {
    if (this.formChofer.valid) {
      const choferData = this.formChofer.value;

      if (this.idChofer) {
        // Lógica para Actualizar (si tienes el método en el servicio)
        console.log('Actualizando chofer...', choferData);
      } else {
        // Lógica para Crear Nuevo
        this.choferService.crear(choferData).subscribe({
          next: (mensaje) => {
            alert(mensaje);
            this.router.navigate(['/choferes']);
          },
          error: (err) => {
            console.error(err);
            alert('Error al guardar: ' + (err.error || 'Verifique la conexión con el servidor'));
          }
        });
      }
    } else {
      // Marcar todos los campos como tocados para mostrar errores de validación si los tienes en el HTML
      this.formChofer.markAllAsTouched();
      alert('Por favor, complete todos los campos obligatorios correctamente.');
    }
  }
}