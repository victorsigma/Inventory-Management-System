import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/auth/login',
    pathMatch: 'full'
  },
  {
    path: 'auth',
    loadChildren: () => import('./modules/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'inventario',
    loadChildren: () => import('./modules/inventario/inventario.module').then(m => m.InventarioModule),
    canActivate: [authGuard],
    data: { roles: ['ADMINISTRADOR'] }
  },
  {
    path: 'salidas',
    loadChildren: () => import('./modules/salidas/salidas.module').then(m => m.SalidasModule),
    canActivate: [authGuard],
    data: { roles: ['ALMACENISTA'] }
  },
  {
    path: 'historial',
    loadChildren: () => import('./modules/historial/historial.module').then(m => m.HistorialModule),
    canActivate: [authGuard],
    data: { roles: ['ADMINISTRADOR'] }
  },
  { path: '**', redirectTo: '/auth/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }