import { Component } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { stringify } from 'node:querystring';
import { text } from 'node:stream/consumers';
import { ParsedUrlQueryInput, StringifyOptions } from 'querystring';
import { Form } from '@angular/forms';


@Component({
  selector: 'app-lista-de-frutas',
  imports: [FormsModule,],
  templateUrl: './lista-de-frutas.html',
  styleUrl: './lista-de-frutas.scss',
})
export class ListaDeFrutas {
  text: any;
  constructor() { }

  private key = 'MinhasTarefas'
  private isBrowser = typeof window !== 'undefined';
  lista(): string[] {
    if (!this.isBrowser) return [];
    const salvar = localStorage.getItem(this.key);
    return salvar ? JSON.parse(salvar) : [];
  }


  adicionar(add: string) {
    const um = this.lista();
    um.push(add);
    this.salvar(um)

  }

  private salvar(text: string[]): void {
    if (!this.isBrowser) return;
    localStorage.setItem(this.key, JSON.stringify(text))
  }

}
