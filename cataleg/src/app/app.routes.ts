import { Routes } from '@angular/router';
import { LlistaProductes } from './components/llista-productes/llista-productes';
import { Pagina404Component } from './components/pagina404/pagina404';
import { NosaltresComponent } from './components/nosaltres/nosaltres';
import { DetalleProductoComponent } from './components/detalle-producto/detalle-producto';
import { Formulari } from './components/formulari/formulari';
import { Login } from './components/login/login';
import { Registre } from './components/registre/registre';

export const routes: Routes = [
  { path: '', component: LlistaProductes },
  { path: 'inici', redirectTo: '', pathMatch: 'full' },
  { path: 'productes', component: LlistaProductes },
  { path: 'nosaltres', component: NosaltresComponent },
  { path: "detalle-producto/:id", component: DetalleProductoComponent},
  { path: "formulari", component: Formulari},
  { path: 'login', component: Login },
  { path: 'registre', component: Registre },
  { path: '**', component: Pagina404Component },
];