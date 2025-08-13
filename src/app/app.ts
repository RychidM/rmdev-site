import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Background} from './components/shared/background/background';
import {MagicCursor} from './shared/components/magic-cursor/magic-cursor';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MagicCursor],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
