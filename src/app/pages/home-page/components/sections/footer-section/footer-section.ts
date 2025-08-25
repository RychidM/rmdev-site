import {Component, ViewChild, AfterViewInit, ElementRef} from '@angular/core';
import {HomeFooter} from '../../home-footer/home-footer';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-footer-section',
  imports: [
    HomeFooter
  ],
  templateUrl: './footer-section.html',
  styleUrl: './footer-section.scss'
})
export class FooterSection implements AfterViewInit {

  @ViewChild('footer', { static: true}) footer! : ElementRef;

  ngAfterViewInit(): void {
    const footerEl = this.footer.nativeElement;

    gsap.fromTo(
      footerEl,
      { y: '100%' },
      {
        y: '0%',
        scrollTrigger: {
          trigger: this.footer.nativeElement,
          start: 'top bottom',
          end: 'top center',
          scrub: true,
        },
      }
    );

  }
}
