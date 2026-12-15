import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Usuarisservice } from '../../services/usuarisservice';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private usuarisService = inject(Usuarisservice);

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
    const usuari = this.usuarisService.login(nom, contrasenya);

    if (this.usuarisService.login(nom, contrasenya)) {
      alert('T\'has validat correctament');
    } else {
      alert('Usuari o contrasenya incorrectes');
    }
  }
}

