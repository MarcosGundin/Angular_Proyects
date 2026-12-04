import { TestBed } from '@angular/core/testing';

import { Catalegservice } from './catalegservice';

describe('Catalegservice', () => {
  let service: Catalegservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Catalegservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
