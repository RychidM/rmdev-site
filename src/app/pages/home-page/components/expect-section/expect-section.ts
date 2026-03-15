import {Component} from '@angular/core';
import photos from '@constants/photos';
import {CarouselSliderDirective} from '../../../../shared/directives/carousel-slider/carousel-slider-directive';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowRight, faArrowLeft  } from '@fortawesome/free-solid-svg-icons'
import {CarouselSliderService} from '../../../../shared/services/carousel-slider-service/carousel-slider-service';
import {NgOptimizedImage} from '@angular/common';

@Component({
  selector: 'app-expect-section',
  imports: [
    CarouselSliderDirective, FontAwesomeModule, NgOptimizedImage
  ],
  templateUrl: './expect-section.html',
  styleUrl: './expect-section.scss'
})
export class ExpectSection {

  constructor(private sliderService: CarouselSliderService) {
  }

  arrowRight = faArrowRight;
  arrowLeft = faArrowLeft;

  moveSlider(direction: string) {
    this.sliderService.moveSlider(direction);
  }

  epSkills: ExpectSkill[] = [
    {
      name: "Flutter Dev",
      icon: photos.flutterLogo,
      desc: "Experienced in developing pixel perfect cross-platform hybrid solutions using the Flutter framework",
    },
    {
      name: "Native iOS Dev",
      icon: photos.swiftLogo,
      desc: "Skilled in developing native iOS applications with the SwiftUI and UiKit framework"
    },
    {
      name: "Native Android Dev",
      icon: photos.jetpackComposeLogo,
      desc: "Experienced in crafting native android mobiles applications with the Jetpack Compose framework",
    },
    {
      name: "Frontend Dev",
      icon: photos.angularLogo,
      desc: "Years of experience developing web applications with Angular framework"
    },
  ];
}

export interface ExpectSkill {
  name: string;
  icon: string;
  desc: string;
}
