import { Component } from '@angular/core';
import photos from '../../../../constants/photos';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  logo = photos.rmDevLogoWhite;
}
