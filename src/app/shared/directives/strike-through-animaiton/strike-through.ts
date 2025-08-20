import {
  Directive,
  Input,
  ElementRef,
  OnInit,
  OnChanges,
  SimpleChanges
} from '@angular/core';
import gsap from 'gsap';

@Directive({
  selector: '[appStrikeThrough]',
  standalone: true,
})
export class StrikeThrough implements OnInit, OnChanges {
  // The index of this specific label in the loop
  @Input('appStrikeThrough') index!: number;
  // The currently selected index for the whole component
  @Input() currentIndex!: number;

  private strikeThroughEl!: HTMLDivElement | null;

  constructor(private hostElRef: ElementRef<HTMLElement>) {
  }

  ngOnInit(): void {
    // Find the .strike-through element inside this directive's host element
    this.strikeThroughEl = this.hostElRef.nativeElement.querySelector('.strike-through');
    // Set the initial state without animation when the view is first loaded
    this.updateState();
  }

  ngOnChanges(changes: SimpleChanges): void {
    // When the currentIndex input changes (and it's not the first time), run the animation.
    if (changes['currentIndex'] && !changes['currentIndex'].firstChange) {
      this.updateState();
    }
  }

  private updateState(): void {
    if (!this.strikeThroughEl) return;

    const isSelected = this.index !== this.currentIndex;

    gsap.to(this.strikeThroughEl, {
      duration: 0.35,
      width: isSelected ? 0 : 'auto',
      ease: 'expo.in',
    });
  }
}
