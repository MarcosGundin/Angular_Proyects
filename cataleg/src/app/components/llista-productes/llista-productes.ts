import { Component } from '@angular/core';
import { DetalleProductoComponent } from '../detalle-producto/detalle-producto';
import { Router, RouterLink } from '@angular/router';
import { Catalegservice } from '../../services/catalegservice';
import { CookieService } from 'ngx-cookie-service';
import { NgxPaginationModule } from 'ngx-pagination';
import { Usuarisservice } from '../../services/usuarisservice';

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
  imports: [RouterLink, NgxPaginationModule],
})
export class LlistaProductes {

productos:Array<any>=[];

myPage: number = 1;//creo un atributo para la paginacion
itemsPage: number = 20//creo un atributo para el numero de elementos por pagina

constructor(private cookieservice: CookieService, private router:Router, private catalegservice:Catalegservice, private usuarisService: Usuarisservice) {
  console.log('Logueado:', this.usuarisService.estaLogueado());
  this.productos = this.catalegservice.getCataleg();
  this.cookieservice.set('proves', 'tot ok', {expires: 7});// creo una cookies de prueba
  }

  goProduct(id: number){
    alert(this.cookieservice.get('proves'));//muestro el valor de la cookie de prueba
    this.router.navigate(['/product', id]);
  }
}