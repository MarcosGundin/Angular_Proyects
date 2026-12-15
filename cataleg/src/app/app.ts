import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { MenuComponent } from './components/menu/menu';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, MenuComponent],
  templateUrl: './app.html',
})
export class AppComponent {
  private router = inject(Router);

  titol = 'Botiga tecnològica';

  get esInici(): boolean {
    return this.router.url === '/';
  }
}