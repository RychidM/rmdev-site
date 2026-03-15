import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import {Background} from '../../../../../components/shared/background/background';
import {Header} from '../../../../../components/shared/header/header';
import {HomeHeroSection} from '../../home-hero-section/home-hero-section';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
@Component({
  selector: 'app-header-section',
  imports: [
    Background,
    Header,
    HomeHeroSection
  ],
  templateUrl: './header-section.html',
  styleUrl: './header-section.scss'
})
export class HeaderSection implements AfterViewInit {

  @ViewChild('hero', { static: true }) hero!: ElementRef;

    ngAfterViewInit(): void {
      const heroEl = this.hero.nativeElement;

      const heroFadeTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroEl,
          start: 'bottom 75%',
          scrub: true
        }
      });

      heroFadeTl.to(heroEl, {
        autoAlpha: 0,
      })

      gsap.to(heroEl, {
        // opacity: 0,
        yPercent: -25,
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Pin while main content scrolls over it
      ScrollTrigger.create({
        trigger: heroEl,
        start: 'top top',
        end: 'bottom top',
        pin: true,
        pinSpacing: false,
      });

    }

}
