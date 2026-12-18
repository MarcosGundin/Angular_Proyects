import { Component } from '@angular/core';
import { Usuarisservice } from '../../services/usuarisservice';

@Component({
  selector: 'app-nosaltres',
  standalone: true,
  templateUrl: './nosaltres.html',
})
export class NosaltresComponent {
  constructor(private usuarisService: Usuarisservice) {
      console.log('Logueado:', this.usuarisService.estaLogueado());
    }
}