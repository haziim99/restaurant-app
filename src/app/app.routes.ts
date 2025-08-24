import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Overview } from './components/overview/overview';
import { Detail } from './components/detail/detail';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./components/overview/overview').then(c => c.Overview) },
  { path: 'detail/:type/:id', loadComponent: () => import('./components/detail/detail').then(c => c.Detail) },
  { path: '**', redirectTo: '' }
];
