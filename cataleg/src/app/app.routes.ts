import { Routes } from '@angular/router';
import { LlistaProductes } from './llista-productes/llista-productes';
import { Pagina404Component } from './pagina404/pagina404';
import { NosaltresComponent } from './nosaltres/nosaltres';
import { MenuAtractivoComponent } from './menu-atractivo/menu-atractivo';

export const routes: Routes = [
  { path: '', component: LlistaProductes },
  { path: 'inici', redirectTo: '', pathMatch: 'full' },
  { path: 'productes', component: LlistaProductes },
  { path: 'nosaltres', component: NosaltresComponent },
  { path: 'menu-atractivo', component: MenuAtractivoComponent },
  { path: "menu-atractivo/:id", component: MenuAtractivoComponent},
  { path: '**', component: Pagina404Component },
];