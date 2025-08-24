import { Component } from '@angular/core';
import photos from '@constants/photos';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { faGithub, faLinkedin, faBehance, faTwitter } from '@fortawesome/free-brands-svg-icons';
import {MagneticItem} from '../../../../shared/directives/magnetic-item-directive/magnetic-item';
import {GlowLines} from '../../../../components/shared/glow-lines/glow-lines';

@Component({
  selector: 'app-home-footer',
  imports: [FontAwesomeModule, MagneticItem, GlowLines],
  templateUrl: './home-footer.html',
  styleUrl: './home-footer.scss'
})
export class HomeFooter {
  public currentYear = new Date().getFullYear();
  protected readonly socials = [
    {
      "link": "https://github.com/rychidm",
      "icon": faGithub,
    },
    {
      "link": "https://www.linkedin.com/in/richard-oppong-826298215",
      "icon": faLinkedin,
    },
    {
      "link": "https://www.behance.net/Platinumimagery",
      "icon": faBehance,
    },
    {
      "link": "https://x.com/platinum_im?s=21&t=2rSPlRF4L5Eo1ckj6YjnMw",
      "icon": faTwitter,
    }
  ];
  protected readonly emailIcon = faEnvelope;
  protected readonly emailAddress = 'rychid@richardoppong.dev';

  protected readonly logo = photos.rmDevLogoWhite;
  protected readonly title = '- Let\'s connect';
  protected readonly subInfo = "Got an exciting project in mind?\n" +
    "I'd love to hear about it! Feel free to send me an email\n" +
    " or connect with me on any of my socials.";

}
