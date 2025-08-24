import {AfterViewInit, Component, ElementRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';

@Component({
  selector: 'app-glow-lines',
  imports: [ CommonModule ],
  templateUrl: './glow-lines.html',
  styleUrl: './glow-lines.scss'
})
export class GlowLines implements AfterViewInit {
  constructor(private elementRef: ElementRef) {}

  ngAfterViewInit(): void {
     gsap.delayedCall(1, () => this.animateGlowLines());
  }

  lines = new Array(7);

  animateGlowLines(): void {
    // Scope queries to the component's own element to avoid conflicts when reused.
    const componentEl = this.elementRef.nativeElement;
    // Provide a generic type to let GSAP and TypeScript know we are working with HTMLElements.
    const glows = gsap.utils.toArray<HTMLElement>(componentEl.querySelectorAll('.glow'));
    if (glows.length === 0) return;

    // Get the height of this specific instance of the component.
    const glowLinesContainer = componentEl.querySelector('.glow-lines');
    if (!glowLinesContainer) return;

    const glowLinesHeight = glowLinesContainer.clientHeight;
    const glowHeight = glows[0].clientHeight;

    glows.forEach((glow, index) => {

      const glowTl = gsap.timeline({
        repeat: -1,
        defaults: {
          duration: 30,
          ease: 'ease',
        },
      });

      if (index % 2 === 0) {
        glowTl.fromTo(glow, { y: -glowHeight }, { y: glowLinesHeight },)
          .set(glow, { rotate: 180 })
          .to(glow, { y: -glowHeight, duration: 30, ease: "ease" })
          .set(glow, { rotate: 0 });
      } else {
        glowTl.fromTo(glow, { y: glowLinesHeight }, { y: -glowHeight })
          .set(glow, { rotate: 0 })
          .to(glow, { y: glowLinesHeight + glowHeight, duration: 30, ease: "ease" }, )
          .set(glow, { rotate: 180 });
      }

    });

  }
}
