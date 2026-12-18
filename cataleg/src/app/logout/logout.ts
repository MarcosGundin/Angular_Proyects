import { Component, inject } from '@angular/core';
import { Usuarisservice } from '../services/usuarisservice';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-logout',
  imports: [],
  templateUrl: './logout.html',
  styleUrl: './logout.css',
})
export class Logout {
usuarisService = inject(Usuarisservice);

private router = inject(Router);
logout(){
localStorage.removeItem('Usuario');
this.router.navigate(['/login']);
  }
}
