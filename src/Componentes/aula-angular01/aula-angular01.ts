import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
@Component({
  selector: 'app-aula-angular01',
  standalone: true,
  imports: [
    FormsModule,
    MatButtonModule,
    MatInputModule,
    MatCardModule
  ],
  templateUrl: './aula-angular01.html',
  styleUrl: './aula-angular01.scss',
})
export class AulaAngular01 {
  titulo: string = 'Meu site';
  //  nome: string = '';
  //  urlimage = 'https://i.redd.it/j7w06fcw8tze1.gif'
  //  mostrarAlert(): void {
  //   alert('O botão esta funcionando')

  numero: number = 0
  adicionar(): void {
    this.numero ++
  }
  descrementar(): void {
    if (this.numero > 0) {
      this.numero --
    }
  }

}
