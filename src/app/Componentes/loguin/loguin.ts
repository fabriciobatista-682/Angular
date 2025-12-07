import { Component, inject } from '@angular/core';
import { AuthService } from '../../service/authservice';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CommonModule, NgIf } from '@angular/common';
import { FormGroup } from '@angular/forms';
import {InputTextModule} from 'primeng/inputtext';
import {ButtonModule} from 'primeng/button';
import {CardModule} from 'primeng/card';
import { DividerModule } from 'primeng/divider';
import { MatListModule } from '@angular/material/list';
import {PasswordModule} from 'primeng/password';
import { PanelModule } from 'primeng/panel';

@Component({
  selector: 'app-loguin',
  standalone: true,
  imports: [FormsModule, RouterModule, ReactiveFormsModule, CommonModule, InputTextModule, ButtonModule, CardModule, DividerModule, MatListModule, PasswordModule, PanelModule, NgIf],
  templateUrl: './loguin.html',
  styleUrls: ['./loguin.scss'],
})
export class Loguin {
  private authService = inject(AuthService);
  private router = inject(Router);

  formLogin = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    senha: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

  entrar() {
    if (this.formLogin.valid) {
      const { email, senha } = this.formLogin.value;
      const sucesso = this.authService.login(email!, senha!);

      if (!sucesso) {
        alert('Usuário ou senha incorretos!');
        return;
      }

      this.router.navigate(['/home']);
    }
    
  }
}
