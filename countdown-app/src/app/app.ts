import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Countdown } from './countdown/countdown';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Countdown],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('countdown-app');
}
