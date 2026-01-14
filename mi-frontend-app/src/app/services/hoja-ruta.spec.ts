import { TestBed } from '@angular/core/testing';

import { HojaRuta } from './hoja-ruta';

describe('HojaRuta', () => {
  let service: HojaRuta;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HojaRuta);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
