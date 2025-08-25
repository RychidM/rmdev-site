import {Component, ElementRef, ViewChild, AfterViewInit} from '@angular/core';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ExpectSection} from '../../expect-section/expect-section';
import {ProjectsSection} from '../../projects-section/projects-section';
import {ProExperience} from '../../pro-experience/pro-experience';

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
export class MainSection implements AfterViewInit {

  @ViewChild('mainContent', {static: true}) mainContent!: ElementRef;

  ngAfterViewInit(): void {
    const mainContentEl = this.mainContent.nativeElement;

    gsap.to(mainContentEl, {
      yPercent: -25,
      ease: 'none',
      scrollTrigger: {
        trigger: this.mainContent.nativeElement,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        pin: false,
      },
    });
  }

}
