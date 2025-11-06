import { Injectable } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Scrollbar from 'smooth-scrollbar';

gsap.registerPlugin(ScrollTrigger);

@Injectable({
  providedIn: 'root'
})
export class SmoothScroll {
  private scrollbar: Scrollbar | null = null;

  /**
   * Initializes smooth scrollbar with GSAP ScrollTrigger integration
   * @param scrollContainer - The HTML element to apply smooth scrolling to
   */
  init(scrollContainer: HTMLElement): void {
    if (this.scrollbar) return;

    this.scrollbar = Scrollbar.init(scrollContainer, {
      damping: 0.07,
      alwaysShowTracks: false,
      renderByPixels: true,
      continuousScrolling: true,
    });

    this.scrollbar.addListener(() => ScrollTrigger.update());

    ScrollTrigger.scrollerProxy(scrollContainer, {
      scrollTop: (value) => {
        if (arguments.length && this.scrollbar) {
          this.scrollbar.scrollTop = value as number;
        }
        return this.scrollbar ? this.scrollbar.scrollTop : 0;
      },
      getBoundingClientRect: () => ({
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      }),
      pinType: 'transform',
    });

    ScrollTrigger.addEventListener('refresh', () => this.scrollbar?.update());
    ScrollTrigger.refresh();
  }

  getScrollbar(): Scrollbar | null {
    return this.scrollbar;
  }

  getScrollElement(): HTMLElement | null {
    return this.scrollbar?.containerEl || null;
  }

  destroy(): void {
    this.scrollbar?.destroy();
    this.scrollbar = null;
  }

  /**
   * Smoothly scrolls the page to the top.
   * If the smooth scrollbar is active, it uses GSAP for animation.
   * Otherwise, it falls back to the native browser's smooth scroll behavior.
   */
  public scrollToTop(): void {

    // Check if the smooth scrollbar instance exists
    if (this.scrollbar) {
      // Use GSAP to animate the scrollbar's scrollTop property
      gsap.to(this.scrollbar, {
        duration: 1.5,
        scrollTop: 0,
        ease: 'expo.inOut' // Corresponds to Expo.easeInOut
      });
    } else {
      // Fallback for native scrolling on mobile or when smooth scroll is disabled
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }

}
