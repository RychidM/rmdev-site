import { Component } from '@angular/core';
import {MagneticItem} from '../../../../shared/directives/magnetic-item-directive/magnetic-item';
import {AccordionDirective} from '../../../../shared/directives/accordion/accordion-directive';

@Component({
  selector: 'app-pro-experience',
  imports: [
    MagneticItem,
    AccordionDirective
  ],
  templateUrl: './pro-experience.html',
  styleUrl: './pro-experience.scss'
})
export class ProExperience {

  experiences : Experience[] = [
    {
      title: "Mobile | FrontEnd Engineer",
      subTitle: "appsNmobile Solutions Ltd",
      content: `Designed and deployed advanced liveness detection, improving ID verification accuracy by 86%.
      Enhanced app responsiveness via Dart Isolates for offloading heavy computations.
      Expanded functionality by integrating native iOS/Android SDKs.
      Integrated multiple third-party SDKs for richer functionality.`,
      isOpen: false,
      techStack: ["Flutter", "Angular", "SwiftUI", "Dart", "JS", "TS", "Kotlin", "Swift"],
    },
    {
      title: "Mobile Engineer",
      subTitle: "Bridge BluePrint Solutions",
      content: `Engineered and launched BluePOS, a POS solution that boosted transaction throughput for retail clients.
      Enhanced reliability with Google Cloud logging and alerting, enabling real-time diagnostics.
      Shipped Blue Palette e-commerce app with integrated payments and live delivery tracking`,
      isOpen: false,
      techStack: ["Flutter", "Dart", "Jetpack Compose", "Kotlin"],
    }
  ];

  toggleXP(selectedIndex: number) : void {
    this.experiences.forEach((item, index) => {
      if (selectedIndex === index) {
        item.isOpen = !item.isOpen;
      } else {
        item.isOpen = false;
      }
    });
  }
}

export default interface Experience {
  title: string;
  subTitle: string;
  content: string;
  isOpen: boolean;
  techStack: string[];
}
