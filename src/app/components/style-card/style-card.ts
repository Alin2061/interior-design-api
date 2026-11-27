import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-style-card',
  imports: [RouterLink],
  templateUrl: './style-card.html',
  styleUrl: './style-card.css'
})
export class StyleCard {
  designStyle = input.required<any>();
}