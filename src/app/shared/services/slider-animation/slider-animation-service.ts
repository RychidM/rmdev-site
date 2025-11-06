import { Injectable, ElementRef } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';

@Injectable({
  providedIn: 'root'
})
export class SliderAnimationService {
  isAnimating = new BehaviorSubject<boolean>(false);
  private cards: HTMLElement[] = [];
  private sliderElement!: HTMLElement;

  constructor() {
    CustomEase.create("cubic", "0.83, 0, 0.17, 1");
  }

  public init(sliderElementRef: ElementRef): void {
    this.sliderElement = sliderElementRef.nativeElement;
    this.initializeCards();
  }

  public slideToNext(): void {
    if (this.isAnimating.value) return;

    this.isAnimating.next(true);

    const lastCard = this.cards.pop() as HTMLElement;

    gsap.to(lastCard, {
      y: "+=150%",
      duration: 0.75,
      ease: "cubic",
      onComplete: () => {
        this.sliderElement.prepend(lastCard);
        this.initializeCards();

        setTimeout(() => {
          this.isAnimating.next(false);
        }, 1000);
      }
    });
  }

  public slideToIndex(index: number): void {
    if (this.isAnimating.value) return;

    const currentLastCardIndex = this.cards.length - 1;
    if (index < 0 || index > currentLastCardIndex || index === currentLastCardIndex) {
      return;
    }

    this.isAnimating.next(true);

    const cardsToMove = this.cards.splice(index + 1);
    const tl = gsap.timeline({
      onComplete: () => {
        cardsToMove.reverse().forEach(card => {
          this.sliderElement.prepend(card);
        });

        this.initializeCards();
        setTimeout(() => {
          this.isAnimating.next(false);
        }, 1000);
      }
    });

    cardsToMove.reverse().forEach((card: HTMLElement) => {
      tl.to(card, { y: "+=150%", duration: 0.75, ease: "cubic" }, "<");
    });

  }

  initializeCards(): void {
    const cards = Array.from(this.sliderElement.querySelectorAll('.card'));
    this.cards = cards as HTMLElement[];
    // const cardsLength = cards.length;

    const slidesTL = gsap.timeline({
      // autoAlpha: 0,
      scrollTrigger: {
        trigger: cards,
        start: 'top 95%',
      }
    });

    slidesTL.fromTo(cards, {
      autoAlpha: 0,
    }, {
      autoAlpha: 1,
      y: (i) => -15 + (15 * i) + "%",
      z: (i) => 15 * i,
      duration: 1,
      ease: "cubic",
      stagger: -0.1,
      scrub: true,
    });
  }

  getCards(): HTMLElement[] {
    return this.cards;
  }

}
