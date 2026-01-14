import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HojaLista } from './hoja-lista';

describe('HojaLista', () => {
  let component: HojaLista;
  let fixture: ComponentFixture<HojaLista>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HojaLista]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HojaLista);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
