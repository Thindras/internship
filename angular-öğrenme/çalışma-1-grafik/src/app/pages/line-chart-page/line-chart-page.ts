import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgChartsModule } from 'ng2-charts';
import { ChartType, ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-line-chart-page',
  imports: [CommonModule, NgChartsModule],
  templateUrl: './line-chart-page.html',
  styleUrl: './line-chart-page.css'
})
export class LineChartPage {

  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [ 'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık' ],
    datasets: [
      {
        data: [ 10, 20, 15, 30, 25, 35, 40, 50, 45, 60, 55, 70, 65 ],
        label: 'Satış Miktarı',
        fill: true,
        borderColor: 'blue',
        backgroundColor: 'rgba(0, 0, 255, 0.3)',
        tension: 0.4
      },
    ]
  };

  public lineChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    plugins: {
      legend: { 
        display: true
      },
    }
  };

  public lineChartType: ChartType = 'line';
}
