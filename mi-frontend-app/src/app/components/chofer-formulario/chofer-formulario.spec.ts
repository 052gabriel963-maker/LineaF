import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChoferFormulario } from './chofer-formulario';

describe('ChoferFormulario', () => {
  let component: ChoferFormulario;
  let fixture: ComponentFixture<ChoferFormulario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChoferFormulario]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChoferFormulario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
