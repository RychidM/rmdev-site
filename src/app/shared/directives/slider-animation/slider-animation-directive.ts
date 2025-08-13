import {Directive, AfterViewInit, ElementRef, HostListener} from '@angular/core';
import {SliderAnimationService} from '../../services/slider-animation/slider-animation-service';
import { CustomEase } from 'gsap/all';
import { gsap } from 'gsap/gsap-core';

gsap.registerPlugin(CustomEase);

@Directive({
  selector: '[appSliderAnimationDirective]'
})
export class SliderAnimationDirective implements AfterViewInit {

  constructor(private elRef: ElementRef, private animationService: SliderAnimationService) {
    CustomEase.create("cubic", "0.83, 0, 0.17, 1");
  }

  ngAfterViewInit(): void {
    this.initializeCards();
    // gsap.set(".slider .card:last-child h1 span", { y: 0 });
  }

  initializeCards(): void {
      const cards = Array.from(this.elRef.nativeElement.querySelectorAll('.card'));
      this.animationService.setCards(cards as HTMLElement[]);

      gsap.to(cards, {
        y: (i) => -15 + (15 * i) + "%",
        z: (i) => 15 * i,
        duration : 1,
        ease: "cubic",
        stagger: -0.1,
      });
  }

  @HostListener('click')
  onClick() {
    if (this.animationService.isAnimating.value) return;
    this.animationService.isAnimating.next(true);

    const slider = this.elRef.nativeElement;
    const cards = this.animationService.getCards();
    const lastCard = cards.pop() as HTMLElement;
    const nextCard = cards[cards.length - 1];

    gsap.to(lastCard.querySelectorAll("h1 span"), {
      y: 200,
      duration: 0.75,
      ease: "cubic"
    });

    gsap.to(lastCard, {
      y: "+=150%",
      duration: 0.75,
      ease: "cubic",
      onComplete: () => {
        slider.prepend(lastCard);
        this.initializeCards();
        // gsap.set(lastCard.querySelectorAll("h1 span"), { y: -200 });

        setTimeout(() => {
          this.animationService.isAnimating.next(false);
        }, 1000);
      }
    });

    if (nextCard) {
      gsap.to(nextCard.querySelectorAll("h1 span"), {
        y: 0,
        duration: 1,
        ease: "cubic",
        stagger: 0.05,
      });
    }
  }
}
