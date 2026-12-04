import { Routes } from '@angular/router';
import { LlistaProductes } from './llista-productes/llista-productes';
import { Pagina404Component } from './pagina404/pagina404';
import { NosaltresComponent } from './nosaltres/nosaltres';
import { DetalleProductoComponent } from './detalle-producto/detalle-producto';
import { Formulari } from './components/formulari/formulari';

export const routes: Routes = [
  { path: '', component: LlistaProductes },
  { path: 'inici', redirectTo: '', pathMatch: 'full' },
  { path: 'productes', component: LlistaProductes },
  { path: 'nosaltres', component: NosaltresComponent },
  { path: "detalle-producto/:id", component: DetalleProductoComponent},
  { path: "formulari", component: Formulari},
  { path: '**', component: Pagina404Component },
];