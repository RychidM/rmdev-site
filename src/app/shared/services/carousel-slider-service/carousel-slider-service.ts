import { Injectable } from '@angular/core';
import gsap from 'gsap';

@Injectable({
  providedIn: 'root'
})
export class CarouselSliderService {

  private slider: HTMLElement | null = null;
  private originalSlides: HTMLElement[] = [];
  private nextBtn: HTMLElement | null = null;
  private prevBtn: HTMLElement | null = null;

  private isAnimating: boolean = false;
  private currentIndex: number = 0;
  private itemWidth: number = 0;
  private stepWidth: number = 0;
  private isInitialized = false;

  constructor() {
  }

  // Utility to prevent rapid firing of the resize handler
  /**
   * Utility to prevent rapid firing of the resize handler
   * @param func - The function to debounce
   * @param waitFor - The delay in milliseconds
   */
  private debounce<F extends (...args: any[]) => any>(func: F, waitFor: number): (...args: Parameters<F>) => void {
    let timeout: ReturnType<typeof setTimeout> | null = null;
    const debounced = (...args: Parameters<F>) => {
      if (timeout !== null) {
        clearTimeout(timeout);
      }
      timeout = setTimeout(() => func(...args), waitFor);
    };
    return debounced as (...args: Parameters<F>) => void;
  }

  public init(): void {
    if (this.isInitialized) return;

    this.slider = document.querySelector('.slider');
    if (!this.slider) {
      console.error('Carousel slider element not found.');
      return;
    }
    this.nextBtn = document.querySelector('.ep-next');
    this.prevBtn = document.querySelector('.ep-prev');

    this.initialSetup();
    this.updateLayout();

    window.addEventListener('resize', this.debounce(() => this.updateLayout(), 250));
    setInterval(() => this.moveSlider('next'), 10000);
    this.isInitialized = true;
  }

  private initialSetup(): void {
    if (!this.slider) return;

    this.originalSlides = Array.from(this.slider.querySelectorAll('.slider-item'));
    if (this.originalSlides.length === 0) {
      console.error('Carousel slider items not found.');
      return;
    }
    this.nextBtn = document.querySelector('.ep-next');
    this.prevBtn = document.querySelector('.ep-prev');

    // Clone slides for infinite loop effect
    this.originalSlides.forEach(slide => {
      const clone = slide.cloneNode(true) as HTMLElement;
      this.slider?.appendChild(clone);
    });
  }

  private getItemsToShow(): number {
    const screenWidth = window.innerWidth;
    if (screenWidth < 768) {
      return 1; // Mobile
    }
    if (screenWidth < 1084) {
      return 2; // Tablet
    }

    if (screenWidth < 1400) {
      return 3;
    }

    return 4; // Desktop
  }

  private updateLayout(): void {
    if (!this.slider) return;

    const allSlides = Array.from(this.slider.querySelectorAll('.slider-item'));
    if (allSlides.length === 0) return;

    // this.itemWidth = parseFloat(window.getComputedStyle(this.originalSlides[0]).width); // From CSS: .slider-item has width: 350px
    this.itemWidth = 350;
    // Get gap from CSS and calculate the width of a single step (item + gap)
    const sliderStyle = window.getComputedStyle(this.slider);
    const gap = parseFloat(sliderStyle.gap) || 0;
    this.stepWidth = this.itemWidth + gap;

    const totalWidth = this.stepWidth * allSlides.length;
    gsap.set(this.slider, {width: totalWidth});

    const itemsToShow = this.getItemsToShow();
    const viewport = this.slider.parentElement;
    if (viewport) {
      // The width for N items is (itemWidth * N). The width for the N-1 gaps between them is (gap * (N-1)).
      const viewportWidth = (this.itemWidth * itemsToShow) + (gap * (itemsToShow - 1)) + (this.isMobile() ? 0 : 30);
      gsap.set(viewport, {width: viewportWidth, overflow: 'hidden'});
    }

    // Instantly update the slider position to reflect the current index with the new layout
    gsap.set(this.slider, {x: -this.currentIndex * this.stepWidth});
  }

  public moveSlider(direction: string): void {
    if (this.isAnimating) return;
    this.isAnimating = true;

    const numOriginalSlides = this.originalSlides.length;

    if (direction === 'next') {
      this.currentIndex++;
    } else {
      if (this.currentIndex === 0) {
        this.currentIndex = numOriginalSlides;
        gsap.set(this.slider, {x: -this.currentIndex * this.stepWidth})
      }
      this.currentIndex--;
    }

    gsap.to(this.slider,
      {
        x: -this.currentIndex * this.stepWidth,
        duration: 0.7,
        ease: 'power1.inOut',
        onComplete: () => {
          if (this.currentIndex >= numOriginalSlides) {
            this.currentIndex = 0;
            gsap.set(this.slider, {x: 0});
          }
          this.isAnimating = false;
        }
      });
  }

  isMobile(): boolean {
    return window.innerWidth < 768;
  }
}
