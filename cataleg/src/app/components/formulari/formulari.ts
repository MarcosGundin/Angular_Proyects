import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { email } from '@angular/forms/signals';
import { Usuarisservice } from '../../services/usuarisservice';

@Component({
  selector: 'app-formulari',
  imports: [ReactiveFormsModule],
  templateUrl: './formulari.html',
  styleUrl: './formulari.css',
})
export class Formulari {

  formGeneric = new FormGroup({
    nom: new FormControl('', [
      Validators.required,
      Validators.minLength(1),
      Validators.maxLength(50),
      Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚàèìòùÀÈÌÒÙäëïöüÄËÏÖÜâêîôûÂÊÎÔÛçÇñÑ]+$/)
    ]),

    email: new FormControl('', [
      Validators.required,
      Validators.email,
      Validators.maxLength(254)
    ]),

    edat: new FormControl('', [
      Validators.required,
      Validators.min(0),
      Validators.max(150),
      Validators.pattern(/^[0-9]+$/)
    ]),

    data: new FormControl('', [
      Validators.required
    ])
  });

  validateform() {
    if (this.formGeneric.invalid) {
      alert("Revisa todos los campos antes de enviar el formulario");
    } else {
      alert("Formulario enviado correctamente");
    }
  }
  constructor(private usuarisService: Usuarisservice) {
    console.log('Logueado:', this.usuarisService.estaLogueado());
  }
}
