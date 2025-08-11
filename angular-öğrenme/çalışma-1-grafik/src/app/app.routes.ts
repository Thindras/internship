import { Routes } from '@angular/router';
import { LineChartPage } from './pages/line-chart-page/line-chart-page';

export const routes: Routes = [
    { path: '', redirectTo: 'line', pathMatch: 'full' },
    { path: 'line', component: LineChartPage}
];
