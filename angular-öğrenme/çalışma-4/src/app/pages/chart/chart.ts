import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ViewChild } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-chart',
  standalone: true,
  imports: [CommonModule, NgChartsModule, FormsModule, TranslateModule],
  templateUrl: './chart.html',
  styleUrls: ['./chart.css']
})
export class Chart {
  public barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
  };

  public barChartLabels: string[] = ['2006', '2007', '2008', '2009', '2010'];
  public barChartDatasets = [
    { data: [65, 59, 80, 81, 56], label: 'Series A' },
    { data: [28, 48, 40, 19, 86], label: 'Series B' }
  ];

  public barChartLegend = true;
  public barChartType = 'bar' as const;

  newLabel = '';
  newValueA: number | null = null;
  newValueB: number | null = null;

  updateChartData() {
  if (
    this.newLabel.trim() !== '' &&
    this.newValueA !== null &&
    this.newValueB !== null
  ) {
    this.barChartLabels.push(this.newLabel);
    this.barChartDatasets[0].data.push(this.newValueA);
    this.barChartDatasets[1].data.push(this.newValueB);

    if (this.chart) {
      this.chart.update();
    }

    this.newLabel = '';
    this.newValueA = null;
    this.newValueB = null;
  }
}


  @ViewChild(BaseChartDirective) chart: BaseChartDirective | undefined;
}
