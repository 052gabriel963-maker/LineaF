import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ControlLista } from './control-lista';

describe('ControlLista', () => {
  let component: ControlLista;
  let fixture: ComponentFixture<ControlLista>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ControlLista]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ControlLista);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
