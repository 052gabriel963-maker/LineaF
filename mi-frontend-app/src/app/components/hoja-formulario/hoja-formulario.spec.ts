import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HojaFormulario } from './hoja-formulario';

describe('HojaFormulario', () => {
  let component: HojaFormulario;
  let fixture: ComponentFixture<HojaFormulario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HojaFormulario]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HojaFormulario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
