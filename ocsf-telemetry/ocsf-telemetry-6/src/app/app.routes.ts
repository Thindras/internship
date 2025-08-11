import { Routes } from '@angular/router';
import { TelemetryPage } from './pages/telemetry/telemetry.page';
import { DataGeneratorPage } from './pages/data-generator/data-generator.page';

export const routes: Routes = [
  { path: '', redirectTo: 'telemetry', pathMatch: 'full' },
  { path: 'telemetry', component: TelemetryPage, title: 'Telemetri Analizi' },
  { path: 'data-generator', component: DataGeneratorPage, title: 'Veri Üretici' },
  { path: '**', redirectTo: 'telemetry' } 
];
