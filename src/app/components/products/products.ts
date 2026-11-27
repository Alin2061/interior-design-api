import { Component, OnInit, computed, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { WebService } from '../../services/web-service';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, DecimalPipe, DatePipe],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetail implements OnInit {

  product = signal<any>(null);
  selectedVariant = signal<any>(null);
  loading = signal(true);
  error = signal('');

  // Builds the map link from the retailer's [longitude, latitude] once the product has loaded
  mapUrl = computed<SafeResourceUrl | null>(() => {
    const p = this.product();
    if (!p?.retailer?.location?.coordinates) return null;

    const [lng, lat] = p.retailer.location.coordinates;
    const bbox = [lng - 0.02, lat - 0.01, lng + 0.02, lat + 0.01].join(',');
    const url = 'https://www.openstreetmap.org/export/embed.html?bbox=' + bbox +
                '&layer=mapnik&marker=' + lat + ',' + lng;

    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  });

  constructor(private route: ActivatedRoute,
              private webService: WebService,
              private sanitizer: DomSanitizer) {}

  ngOnInit() {
    // Re-runs whenever the :id in the URL changes
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.loadProduct(id);
      }
    });
  }

  loadProduct(id: string) {
    this.loading.set(true);
    this.error.set('');

    this.webService.getProduct(id).subscribe({
      next: (product) => {
        this.product.set(product);
        this.selectedVariant.set(product.variants[0]);
        this.loading.set(false);
      },
      error: (err) => {
        if (err.status === 404) {
          this.error.set('This product could not be found. It may have been removed.');
        } else if (err.status === 400) {
          this.error.set('That product link is not valid.');
        } else {
          this.error.set('Could not load this product (status ' + err.status + ').');
        }
        this.loading.set(false);
      }
    });
  }

  selectVariant(variant: any) {
    this.selectedVariant.set(variant);
  }

  stockLabel(stock: number): string {
    if (stock === 0) return 'Out of stock';
    if (stock <= 5) return 'Only ' + stock + ' left';
    return 'In stock';
  }

  categoryIcon(category: string): string {
    const icons: any = {
      furniture: 'bi-lamp',
      decor: 'bi-flower2',
      lighting: 'bi-lightbulb',
      paint: 'bi-paint-bucket'
    };
    return icons[category] ?? 'bi-box';
  }
}