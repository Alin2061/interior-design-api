import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { DesignStyles } from './components/design-styles/design-styles';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home, title: 'Room Studio | Home' },
  { path: 'styles', component: DesignStyles, title: 'Room Studio | Design Styles' },
  { path: '**', component: NotFound, title: 'Room Studio | Page not found' }
];