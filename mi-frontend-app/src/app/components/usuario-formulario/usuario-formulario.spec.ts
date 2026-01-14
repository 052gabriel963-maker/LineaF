import { ComponentFixture, TestBed } from '@angular/core/testing';
// CORRECCIÓN: Se agrega "Component" al nombre de la clase importada
import { UsuarioFormularioComponent } from './usuario-formulario'; 
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';

describe('UsuarioFormularioComponent', () => {
  let component: UsuarioFormularioComponent;
  let fixture: ComponentFixture<UsuarioFormularioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Importamos el componente y los módulos necesarios para que no falle
      imports: [
        UsuarioFormularioComponent, 
        HttpClientTestingModule, 
        ReactiveFormsModule,
        RouterTestingModule
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsuarioFormularioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});