import { TestBed } from '@angular/core/testing';

import { LondingService } from './londing.service';

describe('LondingService', () => {
  let service: LondingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LondingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
