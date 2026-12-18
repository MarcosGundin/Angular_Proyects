import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Usuarisservice } from '../../services/usuarisservice';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './menu.html',
})
export class MenuComponent {
  usuarisService = inject(Usuarisservice);
  constructor() {
    console.log('Logueado:', this.usuarisService.estaLogueado());
  }
}