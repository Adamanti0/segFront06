import { Routes } from '@angular/router';
import { Comlogin } from './components/comlogin/comlogin';
import { Comregistrarse } from './components/comregistrarse/comregistrarse';
import { Comdashboard } from './components/dashboard/comdashboard/comdashboard';
import { Comusuarios } from './components/paginas/comusuarios/comusuarios';

export const routes: Routes = [
	{ path: '', redirectTo: 'login', pathMatch: 'full' },
	{ path: 'login',       component: Comlogin,       title: 'Login'       },
	{ path: 'registrarse', component: Comregistrarse, title: 'Registrarse' },
	{ path: 'dashboard',   component: Comdashboard,   title: 'Dashboard',  children: [
    { path: '', redirectTo: 'usuarios', pathMatch: 'full' },
    { path: 'usuarios', component: Comusuarios, title: 'Usuarios' },
    { path: '**', redirectTo: 'usuarios', pathMatch: 'full' }
  ]},
	{ path: '**', redirectTo: 'login', pathMatch: 'full'}
];
