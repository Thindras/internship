import { Routes } from '@angular/router';
import { Table } from './pages/table/table';
import { Chart } from './pages/chart/chart';
import { Todoapp } from './pages/todoapp/todoapp/todoapp';
import { ButtonDemo } from './pages/button-demo/button-demo';


export const routes: Routes = [
    { path: 'table', component: Table },
    { path: 'chart', component: Chart },
    { path: 'todoapp', component: Todoapp },
    { path: 'button-demo', component: ButtonDemo },
    { path: '', redirectTo: 'table', pathMatch: 'full' },
];
