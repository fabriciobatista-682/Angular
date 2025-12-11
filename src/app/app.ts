import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AulaAngular01 } from '../Componentes/aula-angular01/aula-angular01';
import { Aula3 } from './aula3/aula3';
import { Aula4 } from './aula4/aula4';
import { RouterLink, RouterLinkWithHref } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { FormGroup } from '@angular/forms';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { Lista } from './Componentes/lista/lista';
import { Loguin } from './Componentes/loguin/loguin';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Projeto_angular');

}
