import { Component } from '@angular/core';
import { DetalleProductoComponent } from '../detalle-producto/detalle-producto';
import { Router, RouterLink } from '@angular/router';
import { Catalegservice } from '../../services/catalegservice';

interface Producte {
  id: number;
  nom: string;
  preu: number;
  disponible: boolean;
}

@Component({
  selector: 'app-llista-productes',
  standalone: true,
  templateUrl: './llista-productes.html',
  imports: [RouterLink],
})
export class LlistaProductes {
productos:Array<any>=[];
constructor(private router:Router, private catalegservice:Catalegservice) {
  this.productos = this.catalegservice.getCataleg();
}
}