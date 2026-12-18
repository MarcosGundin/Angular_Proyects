import { Injectable } from '@angular/core';

export interface Usuari {
  nom: string;
  contrasenya: string;
  email: string;
  dni: string;
  dataNaixement: string;
}

@Injectable({
  providedIn: 'root',
})
export class Usuarisservice {
  usuaris: Usuari[] = [
    { nom: 'admin', contrasenya: 'Admin1234', email: 'admin@botiga.cat', dni: '12345678Z', dataNaixement: '1990-01-15' },
    { nom: 'maria', contrasenya: 'Maria2026', email: 'maria@gmail.com', dni: '87654321X', dataNaixement: '1998-06-30' },
  ];

  // Retorna true si l'usuari i la contrasenya són correctes
  login(nom: string, contrasenya: string): boolean {
    const usuari = this.usuaris.find((u) => u.nom === nom && u.contrasenya === contrasenya);
    return usuari !== undefined;
  }

  estaLogueado(): boolean{
    if (localStorage.getItem('Usuario')) {
      return true;
    }else{
      return false;
    }
  }
  // Retorna false si l'usuari ja existeix, i true si s'ha pogut registrar
  registre(usuari: Usuari): boolean {
    const existeix = this.usuaris.find((u) => u.nom === usuari.nom);
    if (existeix) {
      return false;
    }
    this.usuaris.push(usuari);
    return true;
  }
}