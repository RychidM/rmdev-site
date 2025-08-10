import {AfterViewInit, Component} from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';

@Component({
  selector: 'app-glow-lines',
  imports: [ CommonModule ],
  templateUrl: './glow-lines.html',
  styleUrl: './glow-lines.scss'
})
export class GlowLines implements AfterViewInit {

  ngAfterViewInit(): void {
     gsap.delayedCall(1, () => this.animateGlowLines());
  }

  lines = new Array(7);

  animateGlowLines(): void {
    const glows = gsap.utils.toArray('.glow');
    const glowLinesHeight = document.querySelector('.glow-lines')?.clientHeight;
    const glowHeight = document.querySelector('.glow')?.clientHeight;

    glows.forEach((glow, index) => {

      const glowTl = gsap.timeline({
        repeat: -1,
        defaults: {
          duration: 30,
          ease: 'ease',
        },
      });

      if (index % 2 === 0) {
        glowTl.fromTo(glow!, { y: -glowHeight! }, { y: glowLinesHeight! },)
          .set(glow!, { rotate: 180 })
          .to(glow!, { y: -glowHeight!, duration: 30, ease: "ease" })
          .set(glow!, { rotate: 0 });
      } else {
        glowTl.fromTo(glow!, { y: glowLinesHeight! }, { y: -glowHeight! })
          .set(glow!, { rotate: 0 })
          .to(glow!, { y: glowLinesHeight! + glowHeight!, duration: 30, ease: "ease" }, )
          .set(glow!, { rotate: 180 });
      }

    });

  }
}
