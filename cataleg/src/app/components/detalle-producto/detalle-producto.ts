import { Component } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { Catalegservice } from '../../services/catalegservice';
import { Usuarisservice } from '../../services/usuarisservice';
@Component({
  selector: 'app-detalle-producto',
  imports: [],
  templateUrl: './detalle-producto.html',
  styleUrl: './detalle-producto.css',
})


export class DetalleProductoComponent {
 id:number=0;
 producte:any;

  constructor(private activatedRoute: ActivatedRoute, private catalegservice:Catalegservice, private usuarisService: Usuarisservice) {//<--injectem aquest paràmetre
    console.log('Logueado:', this.usuarisService.estaLogueado());
    //esperem que ens passin el paràmetre, això ho fem amb el subscribe
    this.activatedRoute.paramMap.subscribe((parametros: ParamMap) => {
      
      //recollim el paràmetre gràcies a parametro.get. Afegim un signe ! per assegurar a parseInt() que no serà un null o ni undefined
      this.id = parseInt(parametros.get("id")!);//recollim el número que fa de paràmetre

      this.producte = this.catalegservice.getProductById(this.id);
    });
}

}
