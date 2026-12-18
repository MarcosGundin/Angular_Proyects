import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Usuarisservice } from '../../services/usuarisservice';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private usuarisService = inject(Usuarisservice);
  constructor() {
  console.log('Logueado:', this.usuarisService.estaLogueado());
}
   private router = inject(Router);

  formLogin = new FormGroup({
    nom: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    contrasenya: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  get nom() {
    return this.formLogin.controls.nom;
  }

  get contrasenya() {
    return this.formLogin.controls.contrasenya;
  }

  validateform() {
    if (this.formLogin.invalid) {
      return;
    }

    const { nom, contrasenya } = this.formLogin.getRawValue();

    if (this.usuarisService.login(nom, contrasenya)) {
      localStorage.setItem('Usuario', nom);
      this.router.navigate(['/productes']);
    } else {
      alert('Usuari o contrasenya incorrectes');
    }
  }
}


