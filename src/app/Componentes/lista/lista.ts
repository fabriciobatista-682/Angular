import { ButtonModule } from 'primeng/button';
import { ListaService } from './../../service/lista-service';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule, NgForm, NgModel, Form } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { Tarefa } from '../../service/lista-service';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { TableModule } from 'primeng/table';


@Component({
  selector: 'app-lista',
  imports: [FormsModule, CommonModule, MatButtonModule, MatTableModule,
    MatInputModule, MatFormFieldModule, ButtonModule, TableModule],
  templateUrl: './lista.html',
  styleUrl: './lista.scss',
})
export class Lista implements OnInit {
  private service = inject(ListaService);
  novoTitulo = '';
  tarefas: Tarefa[] = [];
  colunas = ['titulos', 'status', 'acoes'];

  ngOnInit(): void {
    this.carregarTarefas()
  }
  carregarTarefas() {
    this.service.listar().subscribe({
      next: (dados) => this.tarefas = dados,
      error: (erro) => console.error('Erro:', erro)
    });
  }

  salvar() {
    if (!this.novoTitulo) return;
    this.service.adicionar(this.novoTitulo).subscribe(() => {
      this.carregarTarefas();
      this.novoTitulo = '';

    });
  }
  deletar(id: string) {
    this.service.remover(id).subscribe(() =>
      this.carregarTarefas())
  }
}


// novoTitulo = '';
// tarefas: Tarefa[] = [];
// private key = 'MinhasTarefas'
// private isBrowser = typeof window !== 'undefined';
// lista(): string[] {
//   if (!this.isBrowser) return [];
//   const salvar = localStorage.getItem(this.key);
//   return salvar ? JSON.parse(salvar) : [];
// }


// adicionar(add: string) {
//   const um = this.lista();
//   um.push(add);
//   this.salvar(um)

// }

// private salvar(text: string[]): void {
//   if (!this.isBrowser) return;
//   localStorage.setItem(this.key, JSON.stringify(text))
// }
