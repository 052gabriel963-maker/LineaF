import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChoferLista } from './chofer-lista';

describe('ChoferLista', () => {
  let component: ChoferLista;
  let fixture: ComponentFixture<ChoferLista>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChoferLista]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChoferLista);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
