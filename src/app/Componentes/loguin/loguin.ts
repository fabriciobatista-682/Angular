import { Component, inject } from '@angular/core';
import { AuthService } from '../../service/authservice';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-loguin',
  standalone: true,
  imports: [FormsModule, RouterModule, ReactiveFormsModule, CommonModule,],
  templateUrl: './loguin.html',
  styleUrls: ['./loguin.scss'],
})
export class Loguin {
  private authService = inject(AuthService);
  private router = inject(Router);

  formLoguin = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    senha: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

  entrar() {
    if (this.formLoguin.valid) {
      const { email, senha } = this.formLoguin.value;
      const sucesso = this.authService.login(email!, senha!);

      if (!sucesso) {
        alert('Usuário ou senha incorretos!');
        return;
      } 

      this.router.navigate(['/home']);
    }
  }
}
