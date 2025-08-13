import { Component } from '@angular/core';
import photos from '@constants/photos';

@Component({
  selector: 'app-expect-section',
  imports: [],
  templateUrl: './expect-section.html',
  styleUrl: './expect-section.scss'
})
export class ExpectSection {
  epSkills : ExpectSkill[] =  [
    {
      name: "Flutter",
      icon: photos.flutterLogo
    },
    {
      name: "SwiftUI",
      icon: photos.swiftLogo
    },
    {
      name: "Angular",
      icon: photos.angularLogo
    },
    {
      name: "Jetpack Compose",
      icon: photos.jetpackComposeLogo
    }
  ];
}

export interface ExpectSkill {
  name: string;
  icon: string;
}
