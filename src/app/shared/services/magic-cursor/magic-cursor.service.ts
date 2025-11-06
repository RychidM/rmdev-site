import { Injectable } from '@angular/core';
import { gsap } from 'gsap/gsap-core'

@Injectable({
  providedIn: 'root'
})
export class MagicCursorService {

  private readonly letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  private interval: ReturnType<typeof setInterval> | null = null;

  // Constants for cursor styling
  private readonly DEFAULT_CURSOR_SIZE = 30;
  private readonly DEFAULT_CURSOR_OPACITY = 0.5;
  private readonly DEFAULT_CURSOR_BORDER = 1;
  private readonly DEFAULT_CURSOR_BG = 'rgba(255, 255, 255, 0.2)';
  private readonly DEFAULT_CURSOR_SHADOW = '0 8px 32px 0 rgba(31, 38, 135, 0.37)';
  private readonly TEXT_CURSOR_SIZE = 95;
  private readonly TEXT_CURSOR_OPACITY = 0.8;
  private readonly ANIMATION_DURATION = 0.3;

  private ball!: HTMLElement;
  private mouse = { x: 0, y: 0 };
  private pos = { x: 0, y: 0 };
  private ratio = 0.15;
  private active = false;

  init(ball: HTMLElement): void {
    this.ball = ball;

    gsap.set(this.ball, {
      xPercent: -50,
      yPercent: -50,
      width: this.DEFAULT_CURSOR_SIZE,
      height: this.DEFAULT_CURSOR_SIZE,
      borderRadius: '50%',
      borderWidth: this.DEFAULT_CURSOR_BORDER,
      opacity: this.DEFAULT_CURSOR_OPACITY,
    });

    document.addEventListener('mousemove', this.trackMouse);
    gsap.ticker.add(this.followCursor);
  }

  private trackMouse = (e: MouseEvent): void => {
    this.mouse.x = e.clientX;
    this.mouse.y = e.clientY;
  }

  private followCursor = (): void => {
    if (!this.active) {
      this.pos.x += (this.mouse.x - this.pos.x) * this.ratio;
      this.pos.y += (this.mouse.y - this.pos.y) * this.ratio;
      gsap.set(this.ball, { x: this.pos.x, y: this.pos.y });
    }
  }

  setHover(active: boolean): void {
    this.active = active;
    gsap.to(this.ball, { scale: active ? 2 : 1, duration: this.ANIMATION_DURATION })
  }

  showText(text: string): void {
    this.ball.innerHTML = `<div class="ball-view">${text}</div>`;

    gsap.to(this.ball, {
      width: this.TEXT_CURSOR_SIZE,
      height: this.TEXT_CURSOR_SIZE,
      opacity: this.TEXT_CURSOR_OPACITY,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: this.DEFAULT_CURSOR_BORDER,
      borderColor: '#fff',
      backgroundColor: '#fff',
      color: '#000',
      duration: this.ANIMATION_DURATION,
      lineHeight: 1,
    });
  }


  reset(): void {
    this.ball.innerHTML = '';
    gsap.to(this.ball, {
      width: this.DEFAULT_CURSOR_SIZE,
      height: this.DEFAULT_CURSOR_SIZE,
      opacity: this.DEFAULT_CURSOR_OPACITY,
      borderWidth: this.DEFAULT_CURSOR_BORDER,
      backgroundColor: this.DEFAULT_CURSOR_BG,
      duration: this.ANIMATION_DURATION,
      boxShadow: this.DEFAULT_CURSOR_SHADOW
    });
  }

  moveTo(x: number, y: number): void {
    gsap.to(this.ball, { duration: this.ANIMATION_DURATION, x, y });
  }

  scaleBall(scale: number): void {
    gsap.to(this.ball, { 
      scale: scale, 
      borderWidth: this.DEFAULT_CURSOR_BORDER, 
      opacity: this.DEFAULT_CURSOR_OPACITY, 
      duration: this.ANIMATION_DURATION 
    });
  }

  resetBall(): void {
    gsap.to(this.ball, {
      scale: 1,
      borderWidth: this.DEFAULT_CURSOR_BORDER,
      opacity: this.DEFAULT_CURSOR_OPACITY,
      backgroundColor: this.DEFAULT_CURSOR_BG,
      width: this.DEFAULT_CURSOR_SIZE,
      height: this.DEFAULT_CURSOR_SIZE,
      duration: this.ANIMATION_DURATION,
      boxShadow: this.DEFAULT_CURSOR_SHADOW
    });
  }

  /**
   * Animates text with a "hacker" style effect where random letters transition to the target text
   * @param element - The HTML element containing the text to animate
   * @param targetText - The final text to display after animation completes
   */
  animateText(element: HTMLElement, targetText: string): void {
    let iterations: number = 0;
    const currentText = element.innerText;

    if (this.interval !== null) clearInterval(this.interval);

    this.interval = setInterval(() => {
      const maxLength = Math.max(currentText.length, targetText.length);

      let animateText = "";

      for (let i = 0; i < maxLength; i++) {
        if (i < iterations) {
          animateText += targetText[i] ?? "";
        } else {
          animateText += this.letters[Math.floor(Math.random() * 26)]
        }
      }

      element.innerText = animateText;

      if (iterations >= maxLength) {
        if (this.interval !== null) {
          clearInterval(this.interval);
        }
        element.innerText = targetText;
      }

      iterations += 1 / 3;

    }, 25);
  }

  /**
   * Cleanup method to remove event listeners and clear intervals
   * Should be called when the service is no longer needed
   */
  destroy(): void {
    document.removeEventListener('mousemove', this.trackMouse);
    gsap.ticker.remove(this.followCursor);
    if (this.interval !== null) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }
}
