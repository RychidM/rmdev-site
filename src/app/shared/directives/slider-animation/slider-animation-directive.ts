import {Directive, AfterViewInit, ElementRef, HostListener} from '@angular/core';
import {SliderAnimationService} from '../../services/slider-animation/slider-animation-service';
import {CustomEase} from 'gsap/all';
import {gsap} from 'gsap/gsap-core';

gsap.registerPlugin(CustomEase);

@Directive({
  selector: '[appSliderAnimationDirective]'
})
export class SliderAnimationDirective implements AfterViewInit {

  constructor(private elRef: ElementRef, private animationService: SliderAnimationService) {
  }

  ngAfterViewInit(): void {
    this.animationService.init(this.elRef);
  }

  @HostListener('click')
  onClick() {
    this.animationService.slideToNext();
  }
}
