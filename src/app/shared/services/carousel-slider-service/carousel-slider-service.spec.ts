import { TestBed } from '@angular/core/testing';

import { CarouselSliderService } from './carousel-slider-service';

describe('CarouselSliderService', () => {
  let service: CarouselSliderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CarouselSliderService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
