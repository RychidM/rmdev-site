import { Component } from '@angular/core';
import photos from '../../../../constants/photos';
import { MagneticItem } from '../../../shared/directives/magnetic-item-directive/magnetic-item';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [
    MagneticItem,
    RouterLink
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  logo = photos.rmDevLogoWhite;
}
