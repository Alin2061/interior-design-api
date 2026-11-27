import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { DesignStyles } from './components/design-styles/design-styles';
import { Products } from './components/products/products';
import { ProductDetail } from './components/product-detail/product-detail';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home, title: 'Room Studio | Home' },
  { path: 'styles', component: DesignStyles, title: 'Room Studio | Design Styles' },
  { path: 'products', component: Products, title: 'Room Studio | Products' },
  { path: 'products/:id', component: ProductDetail, title: 'Room Studio | Product' },
  { path: '**', component: NotFound, title: 'Room Studio | Page not found' }
];