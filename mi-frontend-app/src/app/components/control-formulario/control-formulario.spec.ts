import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ControlFormulario } from './control-formulario';

describe('ControlFormulario', () => {
  let component: ControlFormulario;
  let fixture: ComponentFixture<ControlFormulario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ControlFormulario]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ControlFormulario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
