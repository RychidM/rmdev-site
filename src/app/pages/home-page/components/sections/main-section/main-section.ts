import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExpectSection } from '../../expect-section/expect-section';
import { ProjectsSection } from '../../projects-section/projects-section';
import { ProExperience } from '../../pro-experience/pro-experience';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-main-section',
  imports: [
    ExpectSection,
    ProjectsSection,
    ProExperience
  ],
  templateUrl: './main-section.html',
  styleUrl: './main-section.scss'
})
export class MainSection implements AfterViewInit, OnDestroy {

  @ViewChild('mainContent', {static: true}) mainContent!: ElementRef;
  private mm = gsap.matchMedia();

  ngAfterViewInit(): void {
    const mainContentEl = this.mainContent.nativeElement;

    // GSAP's matchMedia is used to create responsive animations.
    // It automatically handles adding/removing event listeners and reverting animations
    // when the viewport size changes.
    this.mm.add({
      isDesktop: `(min-width: 1024px)`,
      isMobile: `(max-width: 1023px)`
    }, (context) => {
      const { isMobile } = context.conditions as { isMobile: boolean };

      gsap.to(mainContentEl, {
        yPercent: isMobile ? -47 : -25,
        ease: 'none',
        scrollTrigger: {
          trigger: mainContentEl,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
  }

  ngOnDestroy(): void {
    this.mm.revert();
  }

}
