import { Component, QueryList, ElementRef, ViewChildren } from '@angular/core';
import photos from '@constants/photos';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import {faChevronRight} from '@fortawesome/free-solid-svg-icons';
import {SliderAnimationDirective} from '../../../../shared/directives/slider-animation/slider-animation-directive';
import {GlowLines} from '../../../../components/shared/glow-lines/glow-lines';
import {StrikeThrough} from '../../../../shared/directives/strike-through-animaiton/strike-through';
import {SliderAnimationService} from '../../../../shared/services/slider-animation/slider-animation-service';
import {DetailCursorDirective} from '../../../../shared/directives/detail-cursor/detail-cursor-directive';

@Component({
  selector: 'app-projects-section',
  imports: [FontAwesomeModule, SliderAnimationDirective, GlowLines, StrikeThrough, DetailCursorDirective],
  templateUrl: './projects-section.html',
  styleUrl: './projects-section.scss'
})
export class ProjectsSection {

  constructor(private sliderService: SliderAnimationService) {
  }

  faChevronRight = faChevronRight;
  currentIndex: number = 0;

  projects: Project[] = [
    {
      name: "Blue Palette",
      image: photos.bluePaletteMain,
    },
    {
      name: "BluePOS",
      image: photos.bluePOSMain,
    },
    {
      name: "Bracket Buddy",
      image: photos.bracketBuddyMain,
    },
  ];

  get reversedProjects() : Project[] {
    return this.projects.slice().reverse();
  }

  onProjectSelected(index: number) : void {
    if (this.currentIndex === index) {
      return;
    }
    this.currentIndex = index;
    const selectedProj = this.projects[index];
    if (!selectedProj) return;

    const cards = this.sliderService.getCards();
    const liveIndex = cards.findIndex(card => card.dataset["projectName"] === selectedProj.name);

    if (liveIndex !== -1) {
      this.sliderService.slideToIndex(liveIndex);
    }
  }
}

export default interface Project {
  name: string;
  image: string;
}
