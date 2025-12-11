import { Component, inject } from '@angular/core';
import { AuthService } from '../../service/authservice';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';


@Component({
  selector: 'app-loguin',
  imports: [ReactiveFormsModule,
    CommonModule,
    InputTextModule,
    PasswordModule,
    ButtonModule,
    CardModule,],
  templateUrl: './loguin.html',
  styleUrl: './loguin.scss',
})
export class Loguin {
  private authService = inject(AuthService);
  private router = inject(Router);

  formLogin = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    senha: new FormControl('', [Validators.required, Validators.minLength(6)])
  });

  entrar() {
    if (this.formLogin.valid) {
      const email = this.formLogin.get('email')!.value!;
      const senha = this.formLogin.get('senha')!.value!;
      this.authService.login(email, senha).subscribe(sucesso => {
        if (sucesso) {
          this.router.navigate(['/lista']);
        }
      });
    } else {
      this.formLogin.markAllAsTouched();
    }
  }

}
