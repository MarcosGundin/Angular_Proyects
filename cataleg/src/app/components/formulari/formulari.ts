import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-formulari',
  imports: [ReactiveFormsModule],
  templateUrl: './formulari.html',
  styleUrl: './formulari.css',
})
export class Formulari {
formGeneric = new FormGroup({
  nom: new FormControl('',[Validators.required])
});
validateform(){
  alert("Hola")
}

}
