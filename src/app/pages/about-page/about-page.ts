import { AfterViewInit, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { gsap, Expo } from 'gsap/all';
import { Background } from '../../components/shared/background/background';
import { Header } from '../../components/shared/header/header';

@Component({
  selector: 'app-about-page',
  imports: [
    Background,
    Header,
    RouterLink
  ],
  templateUrl: './about-page.html',
  styleUrl: './about-page.scss'
})
export class AboutPage implements AfterViewInit {
  private readonly selectors = {
    pretitle: '.about-pretitle',
    headline: '.about-headline',
    media: '.about-media',
    content: '.about-content'
  };

  ngAfterViewInit(): void {
    const tl = gsap.timeline();
    tl.from(this.selectors.pretitle, { duration: 1, y: 12, autoAlpha: 0, ease: Expo.easeOut });
    tl.from(this.selectors.headline, { duration: 1.4, y: 20, autoAlpha: 0, ease: Expo.easeOut }, 0.15);
    tl.from(this.selectors.media, { duration: 1.2, y: 20, autoAlpha: 0, ease: Expo.easeOut }, 0.25);
    tl.from(this.selectors.content, { duration: 1.2, y: 20, autoAlpha: 0, ease: Expo.easeOut }, 0.35);
  }
}
