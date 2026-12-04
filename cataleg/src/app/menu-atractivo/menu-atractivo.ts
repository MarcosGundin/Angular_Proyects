import { Component } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';

@Component({
  selector: 'app-menu-atractivo',
  imports: [],
  templateUrl: './menu-atractivo.html',
  styleUrl: './menu-atractivo.css',
})


export class MenuAtractivoComponent {
 id:number=0;
 producte:any;

  constructor(private activatedRoute: ActivatedRoute) {//<--injectem aquest paràmetre
    
    //esperem que ens passin el paràmetre, això ho fem amb el subscribe
    this.activatedRoute.paramMap.subscribe((parametros: ParamMap) => {
      
      //recollim el paràmetre gràcies a parametro.get. Afegim un signe ! per assegurar a parseInt() que no serà un null o ni undefined
      this.id = parseInt(parametros.get("id")!);//recollim el número que fa de paràmetre

      this.producte = this.productes.find(p => p.id === this.id);
      console.log('producte trobat: ', this.productes);
    });
}
productes = [
    { id: 1, nom: 'Ratolí òptic', preu: 15, disponible: true },
    { id: 2, nom: 'Auriculars sense fils', preu: 45, disponible: false },
    { id: 3, nom: 'Teclat mecànic', preu: 80, disponible: true },
    { id: 4, nom: 'Ratolí gaming', preu: 39.9, disponible: true },
    { id: 5, nom: 'Alfombreta XXL', preu: 19.5, disponible: true },
    { id: 6, nom: 'Webcam Full HD', preu: 49, disponible: true },
    { id: 7, nom: 'Micròfon USB', preu: 69, disponible: false },
    { id: 8, nom: 'Monitor 24" IPS', preu: 139, disponible: true },
    { id: 9, nom: 'Monitor 27" 144Hz', preu: 229, disponible: true },
    { id: 10, nom: 'Suport per a portàtil', preu: 24.9, disponible: true },
    { id: 11, nom: 'Hub USB-C 7 en 1', preu: 34.9, disponible: true },
    { id: 12, nom: 'Disc dur extern 1TB', preu: 59, disponible: true },
    { id: 13, nom: 'SSD portàtil 500GB', preu: 74, disponible: false },
    { id: 14, nom: 'Memòria USB 64GB', preu: 9.9, disponible: true },
    { id: 15, nom: 'Targeta microSD 128GB', preu: 14.5, disponible: true },
    { id: 16, nom: 'Carregador ràpid 65W', preu: 29, disponible: true },
    { id: 17, nom: 'Bateria externa 20000mAh', preu: 32, disponible: true },
    { id: 18, nom: 'Cable HDMI 2.1', preu: 11.9, disponible: true },
    { id: 19, nom: 'Cable USB-C trenat', preu: 8.5, disponible: true },
    { id: 20, nom: 'Altaveu Bluetooth', preu: 55, disponible: false },
    { id: 21, nom: 'Auriculars gaming', preu: 64.9, disponible: true },
    { id: 22, nom: 'Smartwatch esportiu', preu: 89, disponible: true },
    { id: 23, nom: "Pulsera d'activitat", preu: 29.9, disponible: true },
    { id: 24, nom: 'Router WiFi 6', preu: 99, disponible: false },
    { id: 25, nom: 'Adaptador WiFi USB', preu: 17.5, disponible: true },
    { id: 26, nom: 'Llum LED per a escriptori', preu: 22, disponible: true },
    { id: 27, nom: 'Motxilla per a portàtil', preu: 38, disponible: true },
    { id: 28, nom: 'Ratolí ergonòmic vertical', preu: 42, disponible: false },
    { id: 29, nom: 'Teclat sense fils compacte', preu: 35, disponible: true },
    { id: 30, nom: 'Trípode flexible per a mòbil', preu: 13.9, disponible: true },
    { id: 31, nom: 'Lector de targetes SD', preu: 12, disponible: true },
];

}
