import { Directive, AfterViewInit, HostListener } from '@angular/core';
import {CarouselSliderService} from '../../services/carousel-slider-service/carousel-slider-service';

@Directive({
  selector: '[appCarouselSliderDirective]'
})
export class CarouselSliderDirective implements AfterViewInit {

  autoPlayInterval : number | undefined;
  constructor(private carouselService: CarouselSliderService) { }

  ngAfterViewInit(): void {
    this.carouselService.init();
    // this.autoPlayInterval = setTimeout(() => this.carouselService.moveSlider('next'));
    }

    @HostListener('mouseenter')
    onEnter() {

    }

    @HostListener('mouseleave')
    onLeave() {

    }

}
