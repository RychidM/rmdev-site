import { AfterViewInit, Component } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { MagneticItem } from '../../../../shared/directives/magnetic-item-directive/magnetic-item';
import { faChevronDown, faFileAlt } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { gsap, Expo } from 'gsap/all';

@Component({
  selector: 'app-home-hero-section',
    imports: [
        FaIconComponent,
        MagneticItem
    ],
  templateUrl: './home-hero-section.html',
  styleUrl: './home-hero-section.scss'
})
export class HomeHeroSection implements AfterViewInit {
  resumeUrl = "assets/pdf/Richard-Oppong-resume.pdf";
  icons = [
    {
      link: 'https://github.com/rychidm',
      icon: faGithub,
    },
    {
      link: 'https://www.linkedin.com/in/richard-oppong-826298215',
      icon: faLinkedin
    },
    {
      link: this.resumeUrl,
      icon: faFileAlt
    }
  ];
  arrowDown = faChevronDown;

  ngAfterViewInit(): void {
    gsap.delayedCall(0, () => {
      this.animatePageContent();
      this.animateScrollIcon();
    });
  }

  animatePageContent(): void {
    const hero = document.querySelector(".hero-content");
    hero?.classList.add('show');

    const tl = gsap.timeline();
    tl.from(".name-section", {duration: 2.5, y: 30,  autoAlpha: 0, ease: Expo.easeInOut});
    tl.from(".prof-section", {duration: 2.5, y: 20, autoAlpha: 0, ease: Expo.easeInOut, clearProps: "all" }, 0.2);
  }

  animateScrollIcon(): void {
    const scrollIcons = gsap.utils.toArray(".sc-icon");

    scrollIcons.forEach((icon) => {
      const tl = gsap.timeline({
        repeat: -1,
        yoyo: true,
        ease: Expo.easeInOut,
      });

      tl.to(icon!, {y: 10, duration: 1})
    });

  }
}
