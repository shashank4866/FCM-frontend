import { Routes } from '@angular/router';
import { App } from './app';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },   // default -> home (comes first)
  { path: 'home', component: App, title: 'home' },
  // ...other routes go here (after home)
];
