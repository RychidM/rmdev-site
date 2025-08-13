import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SliderAnimationService {
  isAnimating = new BehaviorSubject<boolean>(false);
  private cards : HTMLElement[] = [];

  constructor() {}

  setCards(cards: HTMLElement[]) : void {
    this.cards = cards;
  }

  getCards() : HTMLElement[] {
    return this.cards;
  }

}
