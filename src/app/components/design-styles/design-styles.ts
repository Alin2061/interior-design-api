import { Component, OnInit, signal } from '@angular/core';
import { WebService } from '../../services/web-service';
import { StyleCard } from '../style-card/style-card';

@Component({
  selector: 'app-design-styles',
  imports: [StyleCard],
  templateUrl: './design-styles.html',
  styleUrl: './design-styles.css'
})
export class DesignStyles implements OnInit {

  style_list = signal<any[]>([]);
  loading = signal(true);
  error = signal('');

  constructor(private webService: WebService) {}

  ngOnInit() {
    this.webService.getStyles().subscribe({
      next: (data) => {
        this.style_list.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Could not load styles (status ' + err.status + '): ' + err.message);
        this.loading.set(false);
      }
    });
  }
}