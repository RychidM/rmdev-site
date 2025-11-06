import { Directive, ElementRef, HostListener, Input } from '@angular/core';
import { MagicCursorService } from '../../services/magic-cursor/magic-cursor.service';
import { gsap } from 'gsap/gsap-core';

@Directive({
  selector: '[appMagneticItem]'
})
export class MagneticItem {

  constructor(private elRef: ElementRef, private cursorService: MagicCursorService) { }

  @Input() scale: number = 2.5;

  @HostListener('mouseenter') onEnter(): void {
    this.cursorService.scaleBall(this.scale);
    // change mouse cursor to none
    this.elRef.nativeElement.style.cursor = 'none';
  }

  @HostListener('mouseleave') onLeave(): void {
    this.cursorService.resetBall();
    gsap.to(this.elRef.nativeElement, { x: 0, y: 0, duration: 0.3, ease: 'power2.out' });

  }

  @HostListener('mousemove', ['$event']) onMouseMove(event: MouseEvent): void {
    const rect = this.elRef.nativeElement.getBoundingClientRect();

    const relX = event.clientX - rect.left;
    const relY = event.clientY - rect.top;

    const movement: number = 35;

    const moveX = ((relX - rect.width / 2) / rect.width) * movement;
    const moveY = ((relY - rect.height / 2) / rect.height) * movement;

    gsap.to(this.elRef.nativeElement, {
      x: moveX,
      y: moveY,
      duration: 0.3,
      ease: 'power2.out'
    });

    this.cursorService.scaleBall(this.scale);
  }
}
