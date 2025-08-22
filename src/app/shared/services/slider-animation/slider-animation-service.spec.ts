import { TestBed } from '@angular/core/testing';

import { SliderAnimationService } from './slider-animation-service';

describe('SliderAnimationService', () => {
  let service: SliderAnimationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SliderAnimationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
