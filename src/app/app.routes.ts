import { Routes } from '@angular/router';
import { Home } from './Componentes/home/home';
import { Loguin } from './Componentes/loguin/loguin';
import { NotFoundError } from 'rxjs';
import { authGuard } from './auth-guard';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Lista } from './Componentes/lista/lista';


export const routes: Routes = [
    {
        path: '**',
        redirectTo: 'loguin',
        pathMatch: 'full'
    },
    {
        path: 'loguin',
        component: Loguin
    },
    {
        path: 'home',
        component: Home,
        canActivate: [authGuard]
    
    },
    { path: 'lista',
        component: Lista,
        canActivate: [authGuard]


    },
    {
        path: 'dashbord',
        loadComponent: () =>
            import('./Componentes/dashbord/dashbord')
                .then(m => m.Dashbord),
        canActivate: [authGuard]
    },
    {
        path: '**',
        redirectTo: ''
    }

];

