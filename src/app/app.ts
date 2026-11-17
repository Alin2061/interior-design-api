import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DesignStyles } from './components/design-styles/design-styles';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DesignStyles],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'Room Studio';
  protected tagline = 'AI-assisted interior design, styled around you';
}