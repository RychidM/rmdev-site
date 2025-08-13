import {Component} from '@angular/core';
import photos from '@constants/photos';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import {faChevronRight} from '@fortawesome/free-solid-svg-icons';
import {SliderAnimationDirective} from '../../../../shared/directives/slider-animation/slider-animation-directive';
import {GlowLines} from '../../../../components/shared/glow-lines/glow-lines';

@Component({
  selector: 'app-projects-section',
  imports: [FontAwesomeModule, SliderAnimationDirective, GlowLines],
  templateUrl: './projects-section.html',
  styleUrl: './projects-section.scss'
})
export class ProjectsSection {
  faChevronRight = faChevronRight;
  projects: Project[] = [
    {
      name: "Bracket Buddy",
      image: photos.bracketBuddyMain,
      isSelected: false,
    },
    {
      name: "BluePOS",
      image: photos.bluePOSMain,
      isSelected: false,
    },

    {
      name: "Blue Palette",
      image: photos.bluePaletteMain,
      isSelected: true,
    },
  ];
}

export default interface Project {
  name: string;
  image: string;
  isSelected: boolean;
}
