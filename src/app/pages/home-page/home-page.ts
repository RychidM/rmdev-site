import { Component } from '@angular/core';
import {Background} from '../../components/shared/background/background';
import {Header} from '../../components/shared/header/header';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';

import {HomeHeroSection} from './components/home-hero-section/home-hero-section';
import {ExpectSection} from './components/expect-section/expect-section';
import {ProjectsSection} from './components/projects-section/projects-section';
import {ProExperience} from './components/pro-experience/pro-experience';
import {HomeFooter} from './components/home-footer/home-footer';
import {HeaderSection} from './components/sections/header-section/header-section';
import {MainSection} from './components/sections/main-section/main-section';
import {FooterSection} from './components/sections/footer-section/footer-section';

@Component({
  selector: 'app-home-page',
  imports: [
    FontAwesomeModule,
    // Background,
    // Header,
    // HomeHeroSection,
    // ExpectSection,
    // ProjectsSection,
    // ProExperience,
    // HomeFooter,
    HeaderSection,
    MainSection,
    FooterSection
  ],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss'
})
export class HomePage {

}
