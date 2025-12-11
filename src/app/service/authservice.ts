
import { HttpClient } from '@angular/common/http';

import { inject, Injectable } from '@angular/core';

import { Router } from '@angular/router';

import { map, Observable } from 'rxjs';

@Injectable({

  providedIn: 'root',

})

export class AuthService {
  static estaLogado() {
    throw new Error('Method not implemented.');
  }
  private router = inject(Router)
  private http = inject(HttpClient);
  login(email: string, senha: string): Observable<boolean> {
    return this.http.get<any[]>(`http://localhost:3000/usuarios?email=${email}&senha=${senha}`)
      .pipe(
        map(usuarios => {
          if (usuarios.length > 0) {
            localStorage.setItem('token', 'token-valido-123');
            return true;
          }
          return false;
        })
      )
  }

  logout() {

    localStorage.removeItem('token')

    this.router.navigate(['/loguin']);

  }

  estaLogado(): boolean {

    return !!localStorage.getItem('token')

  }

}

