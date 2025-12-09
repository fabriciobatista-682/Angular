import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe, NgFor, NgIf, UpperCasePipe } from '@angular/common';
import { FormGroup, NgForm, NgModel, ɵInternalFormsSharedModule } from '@angular/forms';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatFormField, MatLabel } from '@angular/material/input';
import { ListaDeFrutas } from '../service/lista-de-frutas/lista-de-frutas';
import { Loguin } from '../Componentes/loguin/loguin';
import { ReactiveFormsModule } from '@angular/forms';
import { PrimeNG } from 'primeng/config';
import { AutoCompleteCompleteEvent, AutoCompleteModule } from 'primeng/autocomplete';


interface produto {
  name: string;
  tipo: boolean;
  preco: number;
}
@Component({
  selector: 'app-aula3',
  imports: [NgIf, MatButtonModule, MatListModule, ɵInternalFormsSharedModule, ReactiveFormsModule, AutoCompleteModule,],
  templateUrl: './aula3.html',
  styleUrl: './aula3.scss',
})
export class Aula3 {
items: any[] | undefined;
value: any;
suggestions: any;
search($event: AutoCompleteCompleteEvent) {
throw new Error('Method not implemented.');
}
  entrar() {
    throw new Error('Method not implemented.');
  }
  exibirconteuto = true;
 // produto = ['Mouse ', 'Teclado', 'Notbook', 'Headset'];
  //dataAtual = "2022-09-27 18:00:00.00" // ISO
  //preco = 1234.56
  produtos: produto[] = [
    { name: 'Mouse', preco: 3.99, tipo: true },
    { name: 'Teclado', preco: 3.99, tipo: true },
    { name: 'Notebook', preco: 3.99, tipo: true }

  ];
  lista: any;
  novatarefa: any;
  formloguin: any;




}
