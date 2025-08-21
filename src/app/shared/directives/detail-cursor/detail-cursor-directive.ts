import { Directive, ElementRef, HostListener, Input, OnDestroy } from '@angular/core';
import {MagicCursorService} from '../../services/magic-cursor/magic-cursor.service';

@Directive({
  selector: '[appDetailCursor]'
})
export class DetailCursorDirective implements OnDestroy {

  @Input('appDetailCursor') text: string = "";

  constructor(private cursor: MagicCursorService, private elRef: ElementRef) { }

  @HostListener('mouseenter') onEnter() {
    this.cursor.showText(this.text);
    this.elRef.nativeElement.style.cursor = 'none';
  }

  @HostListener('mouseleave') onLeave() {
    this.cursor.reset();
  }

  ngOnDestroy(): void {
    this.cursor.reset();
    }

}
