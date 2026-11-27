import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WebService } from '../../services/web-service';
import { StyleCard } from '../style-card/style-card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, StyleCard],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  featured = signal<any[]>([]);
  loading = signal(true);
  error = signal('');

  steps = [
    { number: 1, icon: 'bi-house-door', title: 'Describe your room',
      text: 'Choose the room type and tell us what you would like to change.' },
    { number: 2, icon: 'bi-palette', title: 'Pick a style and budget',
      text: 'Browse 8 interior styles and set how much you want to spend.' },
    { number: 3, icon: 'bi-stars', title: 'Get AI suggestions',
      text: 'Receive furniture that matches your style and fits your budget, then rate it.' }
  ];

  constructor(private webService: WebService) {}

  ngOnInit() {
    this.webService.getStyles().subscribe({
      next: (data) => {
        this.featured.set(data.slice(0, 4));
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Styles are unavailable right now. Please try again later.');
        this.loading.set(false);
      }
    });
  }
}