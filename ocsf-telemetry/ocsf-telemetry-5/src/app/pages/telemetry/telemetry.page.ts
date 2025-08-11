import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgChartsModule } from 'ng2-charts';
import { NgxEchartsModule } from 'ngx-echarts';
import { ChartConfiguration } from 'chart.js';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { saveAs } from 'file-saver';
import * as OCSF from '@models/ocsf';
import { OcsfFactory } from '../../factories/ocsf.factory';
import { TranslateModule } from '@ngx-translate/core';

(pdfMake as any).vfs = pdfFonts.vfs;

@Component({
  selector: 'app-telemetry',
  standalone: true,
  imports: [CommonModule, FormsModule, NgChartsModule, NgxEchartsModule, TranslateModule],
  templateUrl: './telemetry.page.html',
  styleUrls: ['./telemetry.page.scss']
})
export class TelemetryPage {
  rawData: OCSF.OcsfEvent[] = [];
  errorMessage = '';
  chartLabels: string[] = [];
  chartData: number[] = [];
  barChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    scales: {
      x: { title: { display: true, text: 'Zaman' } },
      y: { title: { display: true, text: 'Olay Sayısı' }, beginAtZero: true }
    },
    plugins: { legend: { display: false } }
  };
  barChartType: 'line' = 'line';
  barChartLegend = false;
  pieLabels: string[] = [];
  pieData: number[] = [];
  pieChartType: 'pie' = 'pie';
  pieChartOptions: ChartConfiguration<'pie'>['options'] = {
    responsive: true,
    plugins: { legend: { position: 'bottom' } }
  };
  heatmapData: number[][] = [];
  heatmapOptions: any;
  dayNames: string[] = ['Pazar', 'Pzt', 'Salı', 'Çar', 'Per', 'Cuma', 'Cmt'];
  barLabels: string[] = [];
  barData: number[] = [];
  topBarChartType: 'bar' = 'bar';
  topBarChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    indexAxis: 'y',
    plugins: { legend: { display: false } }
  };
  filter = {
    class_uid: '',
    src_ip: '',
    user: '',
    severity: '',
    dateFrom: '',
    dateTo: ''
  };
  uniqueClassUids: string[] = [];
  uniqueSrcIps: string[] = [];
  uniqueUsers: string[] = [];
  uniqueSeverities: string[] = [];
  
  get filteredData(): OCSF.OcsfEvent[] {
    return this.rawData.filter(item => {
      const time = new Date(item.time).getTime();
      const from = this.filter.dateFrom ? new Date(this.filter.dateFrom).getTime() : null;
      const to = this.filter.dateTo ? new Date(this.filter.dateTo).getTime() : null;
      const anyItem = item as any;
      return (!this.filter.class_uid || item.class_uid.toString() === this.filter.class_uid) &&
             (!this.filter.src_ip || this.getSrcIp(item) === this.filter.src_ip) &&
             (!this.filter.user || anyItem.actor?.user?.name === this.filter.user) &&
             (!this.filter.severity || item.severity === this.filter.severity) &&
             (!from || time >= from) &&
             (!to || time <= to);
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsedJson = JSON.parse(reader.result as string);
        const dataToProcess = Array.isArray(parsedJson) ? parsedJson : [parsedJson];
        const processedData: OCSF.OcsfEvent[] = [];
        let invalidCount = 0;
        for (const item of dataToProcess) {
          const ocsfEvent = OcsfFactory.createEventFromObject(item);
          if (ocsfEvent) {
            processedData.push(ocsfEvent);
          } else {
            invalidCount++;
          }
        }
        if (invalidCount > 0) {
          this.errorMessage = `${invalidCount} adet geçersiz veya desteklenmeyen OCSF olayı atlandı. Detaylar için konsolu kontrol edin.`;
        } else {
          this.errorMessage = '';
        }
        this.rawData = processedData;
        this.extractUniqueFilterValues();
        this.onFilterChange();
      } catch (e: any) {
        this.errorMessage = 'JSON ayrıştırma hatası: Geçersiz dosya formatı. Detaylar için konsolu kontrol edin.';
        this.rawData = [];
        console.error('JSON ayrıştırma hatası:', e);
      }
    };
    reader.readAsText(file);
  }

  private getSrcIp(item: OCSF.OcsfEvent): string | undefined {
    const anyItem = item as any;
    return anyItem.src_endpoint?.ip_address 
        || anyItem.connection_info?.src_ip 
        || anyItem.device?.ip_address
        || anyItem.actor?.process?.device?.ip_address;
  }

  extractUniqueFilterValues(): void {
    const classUids = new Set<string>();
    const srcIps = new Set<string>();
    const users = new Set<string>();
    const severities = new Set<string>();
    this.rawData.forEach(item => {
      const anyItem = item as any;
      if (item.class_uid !== undefined) classUids.add(item.class_uid.toString());
      const srcIp = this.getSrcIp(item);
      if (srcIp) srcIps.add(srcIp);
      if (anyItem.actor?.user?.name) users.add(anyItem.actor.user.name);
      if (item.severity) severities.add(item.severity);
    });
    this.uniqueClassUids = Array.from(classUids).sort((a, b) => a.localeCompare(b));
    this.uniqueSrcIps = Array.from(srcIps).sort();
    this.uniqueUsers = Array.from(users).sort();
    this.uniqueSeverities = Array.from(severities).sort();
  }

  onFilterChange(): void {
    const data = this.filteredData;
    if (data.length === 0) {
      this.clearCharts();
      return;
    }
    this.processDataForCharts(data);
  }

  resetFilters(): void {
    this.filter = { class_uid: '', src_ip: '', user: '', severity: '', dateFrom: '', dateTo: '' };
    this.onFilterChange();
  }

  processDataForCharts(data: OCSF.OcsfEvent[]): void {
    const timeMap = new Map<string, number>();
    data.forEach(item => {
      const key = new Date(item.time).toISOString().slice(0, 13) + ":00";
      timeMap.set(key, (timeMap.get(key) || 0) + 1);
    });
    const sortedTime = Array.from(timeMap.entries()).sort(([a], [b]) => a.localeCompare(b));
    this.chartLabels = sortedTime.map(e => new Date(e[0]).toLocaleString('tr-TR'));
    this.chartData = sortedTime.map(e => e[1]);
    const classMap = new Map<string, number>();
    data.forEach(item => {
      classMap.set(item.class_name, (classMap.get(item.class_name) || 0) + 1);
    });
    this.pieLabels = Array.from(classMap.keys());
    this.pieData = Array.from(classMap.values());
    const heatmapGrid = Array.from({ length: 7 }, () => Array(24).fill(0));
    data.forEach(item => {
      const date = new Date(item.time);
      heatmapGrid[date.getDay()][date.getHours()]++;
    });
    const heatmapData: number[][] = [];
    for (let d = 0; d < 7; d++) {
      for (let h = 0; h < 24; h++) {
        heatmapData.push([h, d, heatmapGrid[d][h]]);
      }
    }
    this.setHeatmapOptions(heatmapData);
    const ipMap = new Map<string, number>();
    data.forEach(item => {
      const ip = this.getSrcIp(item);
      if (ip) ipMap.set(ip, (ipMap.get(ip) || 0) + 1);
    });
    const ipSorted = Array.from(ipMap.entries()).sort((a, b) => b[1] - a[1]).slice(0, 10);
    this.barLabels = ipSorted.map(i => i[0]);
    this.barData = ipSorted.map(i => i[1]);
  }

  setHeatmapOptions(data: number[][]): void {
    this.heatmapData = data;
    const maxVal = data.length > 0 ? Math.max(...data.map(v => v[2])) : 0;
    this.heatmapOptions = {
      tooltip: { position: 'top' },
      grid: { height: '70%', top: '10%' },
      xAxis: { type: 'category', data: Array.from({ length: 24 }, (_, i) => `${i}`), splitArea: { show: true } },
      yAxis: { type: 'category', data: this.dayNames, splitArea: { show: true } },
      visualMap: { min: 0, max: Math.ceil(maxVal) || 1, calculable: true, orient: 'horizontal', left: 'center', bottom: '0' },
      series: [{ type: 'heatmap', data, label: { show: false } }]
    };
  }
  
  clearCharts(): void {
    this.chartLabels = []; this.chartData = [];
    this.pieLabels = []; this.pieData = [];
    this.heatmapData = [];
    this.barLabels = []; this.barData = [];
  }

  downloadPDF(): void {
    const data = this.filteredData;
    if (data.length === 0) return;

    const flattenedData = data.map(item => this.flattenObject(item));

    const allHeaders = new Set<string>();
    flattenedData.forEach(row => {
      Object.keys(row).forEach(key => allHeaders.add(key));
    });
    const headerArray = Array.from(allHeaders).sort();

    const body: any[] = [
      headerArray.map(header => ({ text: header, bold: true }))
    ];

    flattenedData.forEach(row => {
      const rowData = headerArray.map(header => {
        const value = row[header];
        return (value === null || value === undefined) ? '' : String(value);
      });
      body.push(rowData);
    });

    const docDefinition: any = {
      content: [
        { text: 'OCSF Telemetri Raporu', style: 'header' },
        {
          table: {
            headerRows: 1,
            widths: Array(headerArray.length).fill('auto'),
            body
          }
        }
      ],
      styles: {
        header: {
          fontSize: 18,
          bold: true,
          marginBottom: 10
        }
      },
      defaultStyle: {
        fontSize: 8
      },
      pageOrientation: 'landscape'
    };

    pdfMake.createPdf(docDefinition).download('telemetry-report.pdf');
  }

  downloadJSON(): void {
    const json = JSON.stringify(this.filteredData, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    saveAs(blob, 'telemetry-data.json');
  }

  downloadCSV(): void {
    const data = this.filteredData;
    if (data.length === 0) return;

    const flattenedData = data.map(item => this.flattenObject(item));

    const allHeaders = new Set<string>();
    flattenedData.forEach(row => {
      Object.keys(row).forEach(key => allHeaders.add(key));
    });
    const headerArray = Array.from(allHeaders).sort();

    const csvRows = [
      headerArray.join(','),
      ...flattenedData.map(row => 
        headerArray.map(header => {
          const value = row[header];
          const escaped = (value === null || value === undefined) 
            ? '' 
            : String(value).replace(/"/g, '""');
          return `"${escaped}"`;
        }).join(',')
      )
    ];
    
    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'telemetry-data.csv');
  }

  private flattenObject(obj: any, parentKey = ''): { [key: string]: any } {
    let result: { [key: string]: any } = {};

    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const propName = parentKey ? `${parentKey}.${key}` : key;
        const value = obj[key];

        if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
          result = { ...result, ...this.flattenObject(value, propName) };
        } else if (Array.isArray(value)) {
            result[propName] = JSON.stringify(value);
        }
        else {
          result[propName] = value;
        }
      }
    }
    return result;
  }
}