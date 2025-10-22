import { Routes } from '@angular/router';
import { Home } from '../components/home/home';
import { Usuarios } from '../components/usuarios/usuarios';
import { Acerca } from '../components/acerca/acerca';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'usuarios', component: Usuarios},
  { path: 'acerca', component: Acerca },
  { path: '**', redirectTo: '/home' }
];

