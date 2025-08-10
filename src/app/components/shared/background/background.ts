import {AfterViewInit, Component} from '@angular/core';
import {GlowLines} from '../glow-lines/glow-lines';
import { gsap, Expo } from 'gsap';

@Component({
  selector: 'app-background',
  imports: [
    GlowLines
  ],
  templateUrl: './background.html',
  styleUrl: './background.scss'
})
export class Background implements  AfterViewInit {

    ngAfterViewInit(): void {
        const tl = gsap.timeline();
        tl.from(".ghost-text", {duration: 2.5, autoAlpha: 0, ease: Expo.easeIn});
    }

}
