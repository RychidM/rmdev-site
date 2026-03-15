import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { HeaderSection } from './components/sections/header-section/header-section';
import { MainSection } from './components/sections/main-section/main-section';
import { FooterSection } from './components/sections/footer-section/footer-section';
import { SmoothScroll } from '../../shared/services/smooth-scroll/smooth-scroll';

@Component({
  selector: 'app-home-page',
  imports: [
    FontAwesomeModule,
    HeaderSection,
    MainSection,
    FooterSection
  ],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss'
})
export class HomePage implements AfterViewInit {

  constructor(private scrollService: SmoothScroll) {}

  @ViewChild('scrollContainer', { static: true }) scrollContainer!: ElementRef;

  ngAfterViewInit(): void {
    // this.scrollService.init(this.scrollContainer.nativeElement);
  }

}
