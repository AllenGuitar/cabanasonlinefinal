import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage) },
  { path: 'listado', loadComponent: () => import('./pages/listado/listado.page').then(m => m.ListadoPage) },
  { path: 'detalle/:id', loadComponent: () => import('./pages/detalle/detalle.page').then(m => m.DetallePage) },
  { path: 'reservas', loadComponent: () => import('./pages/reservas/reservas.page').then(m => m.ReservasPage) },
  { path: 'usuarios', loadComponent: () => import('./pages/usuarios/usuarios.page').then(m => m.UsuariosPage) }
];
