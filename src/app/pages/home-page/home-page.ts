import { Component } from '@angular/core';
import {Background} from '../../components/shared/background/background';
import {Header} from '../../components/shared/header/header';

@Component({
  selector: 'app-home-page',
  imports: [
    Background,
    Header
  ],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss'
})
export class HomePage {

}
