
import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { Usuarisservice } from '../../services/usuarisservice';

/** Validació a nivell de formulari: contrasenya i repetir contrasenya han de ser iguals. */
function contrasenyesIguals(grup: AbstractControl): ValidationErrors | null {
  const contrasenya = grup.get('contrasenya')?.value;
  const repetir = grup.get('repetirContrasenya')?.value;

  return contrasenya === repetir ? null : { noCoincideix: true };
}

@Component({
  selector: 'app-registre',
  imports: [ReactiveFormsModule],
  templateUrl: './registre.html',
  styleUrl: './registre.css',
})
export class Registre {
  private usuarisService = inject(Usuarisservice);

  expData: RegExp = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/(\d{4})$/;

  // Expressió regular per a una data en format dd/mm/yyyy

  formRegistre = new FormGroup(
    {
      nom: new FormControl('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.minLength(4),
          Validators.maxLength(20),
          Validators.pattern(/^[a-zA-Z0-9_]+$/),
        ],
      }),

      // Mínim 8 caràcters, almenys una lletra i un número
      contrasenya: new FormControl('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(30),
          Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d).+$/),
        ],
      }),

      repetirContrasenya: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),

      email: new FormControl('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.email,
          Validators.maxLength(254),
        ],
      }),

      // 8 números + 1 lletra (9 caràcters)
      dni: new FormControl('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.minLength(9),
          Validators.maxLength(9),
          Validators.pattern(/^[0-9]{8}[A-Za-z]$/),
          this.validateDNI(),
        ],
      }),

      dataNaixement: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required,
                    this.validatorDate()],
      }),
    },
    { validators: contrasenyesIguals }
  );

  get nom() {
    return this.formRegistre.controls.nom;
  }

  get contrasenya() {
    return this.formRegistre.controls.contrasenya;
  }

  get repetirContrasenya() {
    return this.formRegistre.controls.repetirContrasenya;
  }

  get email() {
    return this.formRegistre.controls.email;
  }

  get dni() {
    return this.formRegistre.controls.dni;
  }

  get dataNaixement() {
    return this.formRegistre.controls.dataNaixement;
  }

  validatorDate(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {

      const valor = control.value;

      if (!valor) {
        return null;
      }

      const resultado = valor.split('-');

      const dia = resultado[2];
      const mes = resultado[1];
      const anyo = resultado[0];

      const fechaConvertida = dia + '/' + mes + '/' + anyo;

      if (!this.expData.test(fechaConvertida)) {
        return { dataInvalida: true };
      }

      const fecha = new Date(Number(anyo), Number(mes) - 1, Number(dia));

      if (
        fecha.getDate() !== Number(dia) ||
        fecha.getMonth() !== Number(mes) - 1 ||
        fecha.getFullYear() !== Number(anyo) ||
        Number(anyo) < 1900 ||
        fecha > new Date()
      ) {
        return { dataInvalida: true };
      }

      return null;
    };
  }

  // Validació del DNI
  validateDNI(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const dni = control.value;

      if (!dni || !/^[0-9]{8}[A-Za-z]$/.test(dni)) {
        return null;
      }

      const numeros = Number(dni.slice(0, -1));
      const letra = dni.slice(-1).toUpperCase();

      const letras = 'TRWAGMYFPDXBNJZSQVHLCKE';

      const letraCorrecta = letras[numeros % 23];

      if (letra !== letraCorrecta) {
        return { dniInvalido: true };
      }

      return null;
    };
  }

  validateform() {
    if (this.formRegistre.invalid) {
      // Fem visibles els errors de tots els camps
      this.formRegistre.markAllAsTouched();
      alert('Tens camps erronis');
      return;
    }

    alert('Tot correcte. Gràcies');

    const { nom, contrasenya, email, dni, dataNaixement } =
      this.formRegistre.getRawValue();

    if (this.usuarisService.registre({ nom, contrasenya, email, dni, dataNaixement })) {
      alert('Usuari registrat correctament');
      this.formRegistre.reset();
    } else {
      alert('Aquest usuari ja existeix');
    }
  }
  constructor() {
      console.log('Logueado:', this.usuarisService.estaLogueado());
    }
}
