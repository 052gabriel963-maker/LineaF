import { TestBed } from '@angular/core/testing';

import { Chofer } from './chofer';

describe('Chofer', () => {
  let service: Chofer;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Chofer);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
