import {AfterViewInit, Component, ElementRef} from '@angular/core';
import { MagicCursorService }  from '../../services/magic-cursor/magic-cursor.service';

@Component({
  selector: 'app-magic-cursor',
  imports: [],
  templateUrl: './magic-cursor.html',
  styleUrl: './magic-cursor.scss'
})
export class MagicCursor implements  AfterViewInit {

    constructor(private el: ElementRef, private cursorService: MagicCursorService) { }

    ngAfterViewInit(): void {
      const ball = this.el.nativeElement.querySelector("#ball");
      this.cursorService.init(ball);
    }

}
