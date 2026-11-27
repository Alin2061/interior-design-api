import { Component, OnInit, computed, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { WebService } from '../../services/web-service';

@Component({
  selector: 'app-products',
  imports: [FormsModule, RouterLink, DecimalPipe],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  // Options shown in the filter panel
  categories = ['furniture', 'decor', 'lighting', 'paint'];
  styleNames = signal<string[]>([]);
  sortOptions = [
    { value: '', label: 'Recommended' },
    { value: 'price_asc', label: 'Price: low to high' },
    { value: 'price_desc', label: 'Price: high to low' },
    { value: 'rating', label: 'Top rated' },
    { value: 'name', label: 'Name A–Z' }
  ];

  // Current filter values (kept in sync with the URL)
  q = '';
  category = '';
  selectedStyles: string[] = [];
  minPrice: number | null = null;
  maxPrice: number | null = null;
  minRating = '';
  sort = '';
  page = 1;
  pageSize = 12;

  // Results from the API
  products = signal<any[]>([]);
  total = signal(0);
  loading = signal(true);
  error = signal('');
  showFilters = signal(false);

  totalPages = computed(() => Math.max(1, Math.ceil(this.total() / this.pageSize)));

  constructor(private webService: WebService,
              private route: ActivatedRoute,
              private router: Router) {}

  ngOnInit() {
    // Style names for the checkboxes come from the API too
    this.webService.getStyles().subscribe({
      next: (styles) => this.styleNames.set(styles.map((s: any) => s.name))
    });

    // Every time the URL query string changes, read the filters and reload
    this.route.queryParamMap.subscribe(params => {
      this.q = params.get('q') ?? '';
      this.category = params.get('category') ?? '';
      this.selectedStyles = params.get('style') ? params.get('style')!.split(',') : [];
      this.minPrice = params.get('min_price') ? Number(params.get('min_price')) : null;
      this.maxPrice = params.get('max_price') ? Number(params.get('max_price')) : null;
      this.minRating = params.get('min_rating') ?? '';
      this.sort = params.get('sort') ?? '';
      this.page = Number(params.get('pn') ?? 1);
      this.loadProducts();
    });
  }

  loadProducts() {
    this.loading.set(true);
    this.error.set('');

    this.webService.getProducts({
      q: this.q,
      category: this.category,
      style: this.selectedStyles.join(','),
      min_price: this.minPrice,
      max_price: this.maxPrice,
      min_rating: this.minRating,
      sort: this.sort,
      pn: this.page,
      ps: this.pageSize
    }).subscribe({
      next: (response) => {
        this.products.set(response.results);
        this.total.set(response.total);
        this.loading.set(false);
      },
      error: (err) => {
        // A 400 from the API contains validation messages - show them to the user
        const apiErrors = err.error?.errors;
        this.error.set(apiErrors
          ? Object.values(apiErrors).join(' ')
          : 'Could not load products (status ' + err.status + ').');
        this.products.set([]);
        this.total.set(0);
        this.loading.set(false);
      }
    });
  }

  // Put the filters into the URL; the subscription in ngOnInit then reloads
  applyFilters(page: number = 1) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: this.q || null,
        category: this.category || null,
        style: this.selectedStyles.length ? this.selectedStyles.join(',') : null,
        min_price: this.minPrice ?? null,
        max_price: this.maxPrice ?? null,
        min_rating: this.minRating || null,
        sort: this.sort || null,
        pn: page > 1 ? page : null
      }
    });
  }

  toggleStyle(name: string) {
    if (this.selectedStyles.includes(name)) {
      this.selectedStyles = this.selectedStyles.filter(s => s !== name);
    } else {
      this.selectedStyles = [...this.selectedStyles, name];
    }
    this.applyFilters();
  }

  clearFilters() {
    this.router.navigate([], { relativeTo: this.route, queryParams: {} });
  }

  activeFilters() {
    const chips: { key: string; value: string; label: string }[] = [];
    if (this.q) chips.push({ key: 'q', value: this.q, label: '"' + this.q + '"' });
    if (this.category) chips.push({ key: 'category', value: this.category, label: this.category });
    for (const s of this.selectedStyles) chips.push({ key: 'style', value: s, label: s });
    if (this.minPrice !== null) chips.push({ key: 'min_price', value: '', label: 'From £' + this.minPrice });
    if (this.maxPrice !== null) chips.push({ key: 'max_price', value: '', label: 'Up to £' + this.maxPrice });
    if (this.minRating) chips.push({ key: 'min_rating', value: '', label: this.minRating + '★ & up' });
    return chips;
  }

  removeFilter(chip: { key: string; value: string }) {
    switch (chip.key) {
      case 'q': this.q = ''; break;
      case 'category': this.category = ''; break;
      case 'style': this.selectedStyles = this.selectedStyles.filter(s => s !== chip.value); break;
      case 'min_price': this.minPrice = null; break;
      case 'max_price': this.maxPrice = null; break;
      case 'min_rating': this.minRating = ''; break;
    }
    this.applyFilters();
  }

  goToPage(p: number) {
    if (p < 1 || p > this.totalPages() || p === this.page) return;
    this.applyFilters(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Show at most 5 page numbers around the current page
  visiblePages(): number[] {
    const last = this.totalPages();
    let start = Math.max(1, this.page - 2);
    const end = Math.min(last, start + 4);
    start = Math.max(1, end - 4);
    const pages: number[] = [];
    for (let p = start; p <= end; p++) pages.push(p);
    return pages;
  }

  rangeStart() {
    return (this.page - 1) * this.pageSize + 1;
  }

  rangeEnd() {
    return Math.min(this.page * this.pageSize, this.total());
  }

  lowestPrice(product: any): number {
    return Math.min(...product.variants.map((v: any) => v.price.amount));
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