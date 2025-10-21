import { TestBed } from '@angular/core/testing';

import { LocaleS } from './locale-s';

describe('LocaleS', () => {
  let service: LocaleS;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LocaleS);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
