import { Component } from '@angular/core';
import photos from '../../../../constants/photos';
import { MagneticItem } from '../../../shared/directives/magnetic-item-directive/magnetic-item';

@Component({
  selector: 'app-header',
  imports: [
    MagneticItem
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  logo = photos.rmDevLogoWhite;
}
