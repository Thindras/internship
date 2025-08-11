import { Routes } from '@angular/router';
import { TelemetryPage } from './pages/telemetry/telemetry.page';

export const routes: Routes = [
  { path: '', component: TelemetryPage }, 
  { path: '**', redirectTo: '' } 
];