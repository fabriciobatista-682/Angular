import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, NgFor } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ListaService, Tarefa } from '../../service/lista-service';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-lista',
  imports: [FormsModule, CommonModule, MatTableModule, ButtonModule, InputTextModule],
  templateUrl: './lista.html',
  styleUrl: './lista.scss',
})
export class Lista implements OnInit {
  private service = inject(ListaService);
  novoTitulo = '';
  tarefas: Tarefa[] = [];
  colunas = ['titulo', 'status', 'acoes'];

  ngOnInit(): void {
    this.carregarTarefas();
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
