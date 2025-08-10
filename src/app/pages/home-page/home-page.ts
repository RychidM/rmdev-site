import {AfterViewInit, Component} from '@angular/core';
import {Background} from '../../components/shared/background/background';
import {Header} from '../../components/shared/header/header';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import { faChevronDown, faFileAlt } from '@fortawesome/free-solid-svg-icons';
import { gsap, Expo } from 'gsap/all';

@Component({
  selector: 'app-home-page',
  imports: [
    FontAwesomeModule,
    Background,
    Header
  ],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss'
})
export class HomePage implements  AfterViewInit {

  ngAfterViewInit(): void {
    gsap.delayedCall(0.8, () => {
      this.animateScrollIcon();
      this.animatePageContent();
    });
  }

  icons = [faLinkedin, faGithub, faFileAlt];
  arrowDown = faChevronDown;

  animatePageContent() : void {
      const hero = document.querySelector(".hero-content");
      hero?.classList.add('show');

      const tl = gsap.timeline();
      tl.from(".name-section", {duration: 2.5, y: 30, x: 50, autoAlpha: 0, ease: Expo.easeInOut});
      tl.from(".prof-section", {duration: 2.5, y: 20, autoAlpha: 0, ease: Expo.easeInOut, clearProps: "all" }, 0.2);
  }

  animateScrollIcon() : void {
    const scrollIcons = gsap.utils.toArray(".sc-icon");

    scrollIcons.forEach((icon ) => {
      const tl = gsap.timeline({
        repeat: -1,
        yoyo: true,
        ease: Expo.easeInOut,
      });

      tl.to(icon!, {y: 10, duration: 1})
    });

  }

}
