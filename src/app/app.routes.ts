import { Routes } from '@angular/router';
import { Pag0 } from './pages/pag-0/pag-0';
import { Pag1 } from './pages/pag-1/pag-1';
import { Pag2 } from './pages/pag-2/pag-2';
import { PagInicio } from './pages/pag-inicio/pag-inicio';
export const routes: Routes = [
   {path:'',component:PagInicio},
   {path: 'pagina0',component:Pag0},
   {path: 'pagina1', component:Pag1},
   {path: 'pagina2', component:Pag2},
   {path: '**', redirectTo: ''}

];
