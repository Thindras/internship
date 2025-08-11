import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Navbar } from './shared/navbar/navbar';
import { ThemeService } from './theme.service';

import {
  generateNAuthenticationEvents,
  generateNNetworkTrafficEvents,
  generateNFileEvents,
  generateNProcessEvents,
} from './utils/test-data-generator';
import { exportEventsToJsonFile } from './utils/export-to-json';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'staj-projesi';

  public totalCount = 100;
  public authRatio = 0.3;
  public networkRatio = 0.3;
  public fileRatio = 0.2;
  public processRatio = 0.2;

  constructor(private themeService: ThemeService) {}

  ngOnInit(): void {
    this.themeService.initTheme();
  }

  downloadMockData(): void {
    const authCount = Math.floor(this.totalCount * this.authRatio);
    const netCount = Math.floor(this.totalCount * this.networkRatio);
    const fileCount = Math.floor(this.totalCount * this.fileRatio);
    const processCount = Math.floor(this.totalCount * this.processRatio);

    const allEvents = [
      ...generateNAuthenticationEvents(authCount),
      ...generateNNetworkTrafficEvents(netCount),
      ...generateNFileEvents(fileCount),
      ...generateNProcessEvents(processCount),
    ];

    exportEventsToJsonFile(allEvents, `mock-${this.totalCount}-events.json`);
  }
}
