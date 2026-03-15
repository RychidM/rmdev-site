import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MagicCursor } from './shared/components/magic-cursor/magic-cursor';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MagicCursor],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
