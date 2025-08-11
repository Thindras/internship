import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { NgChartsModule } from 'ng2-charts';
import { NgxEchartsModule } from 'ngx-echarts';
import { ChartConfiguration } from 'chart.js';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { saveAs } from 'file-saver';
import * as OCSF from '@models/ocsf.model'; 

(pdfMake as typeof pdfMake).vfs = (pdfFonts as any).pdfMake?.vfs || pdfFonts as any;

@Component({
  selector: 'app-telemetry',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule, NgChartsModule, NgxEchartsModule],
  templateUrl: './telemetry.page.html',
  styleUrls: ['./telemetry.page.scss']
})
export class TelemetryPage {
  rawData: any[] = [];
  errorMessage = '';

  // Line chart
  chartLabels: string[] = [];
  chartData: number[] = [];
  barChartOptions: ChartConfiguration<'line'>['options'] = {
  responsive: true,
  scales: {
    x: {
      title: { display: true, text: 'Zaman' },
      ticks: {
        maxRotation: 60,
        minRotation: 45,
        autoSkip: true,
        maxTicksLimit: 20
      }
    },
    y: {
      title: { display: true, text: 'Olay Sayısı' },
      beginAtZero: true,
      suggestedMax: Math.max(...this.chartData) + 10 
    }
  }
};

  barChartLegend = false;
  barChartType: 'line' = 'line';

  // Pie chart
  pieLabels: string[] = [];
  pieData: number[] = [];
  pieChartType: 'pie' = 'pie';
  pieChartOptions: ChartConfiguration<'pie'>['options'] = {
    responsive: true,
    plugins: { legend: { position: 'bottom' } }
  };

  // Heatmap
  heatmapData: number[][] = [];
  heatmapOptions: any;
  dayNames: string[] = [ 'Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];

  // Top IPs
  barLabels: string[] = [];
  barData: number[] = [];
  topBarChartType: 'bar' = 'bar';
  topBarChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    indexAxis: 'y',
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Top 10 Source IPs' }
    },
    scales: {
      x: { title: { display: true, text: 'Olay Sayısı' } }, 
      y: { title: { display: true, text: 'IP Adresi' } } 
    }
  };

  // Filters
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

  get filteredData(): any[] {
    return this.rawData.filter(item => {
      const time = new Date(item.time).getTime();
      const from = this.filter.dateFrom ? new Date(this.filter.dateFrom).getTime() : null;
      const to = this.filter.dateTo ? new Date(this.filter.dateTo).getTime() : null;

      return (!this.filter.class_uid || parseInt(item.class_uid, 10) === parseInt(this.filter.class_uid, 10)) &&
             (!this.filter.src_ip || this.getSrcIp(item) === this.filter.src_ip) && 
             (!this.filter.user || (item.user && item.user.name === this.filter.user)) && 
             (!this.filter.severity || item.severity === this.filter.severity) &&
             (!from || time >= from) &&
             (!to || time <= to);
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];
    const reader = new FileReader();

    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string);
        const dataToValidate = Array.isArray(parsed) ? parsed : [parsed];

        const processedData = dataToValidate.map(item => {
          if (item.class_uid && typeof item.class_uid === 'string') {
            item.class_uid = parseInt(item.class_uid, 10);
          }
          if (isNaN(item.class_uid)) {
            console.warn('Invalid class_uid found, skipping item:', item);
            return null; 
          }
          return item;
        }).filter(item => item !== null);

        if (processedData.every(this.validateSchema.bind(this))) {
          this.rawData = processedData;
          this.errorMessage = '';
          this.extractUniqueFilterValues();
          this.onFilterChange();
        } else {
          this.errorMessage = 'Yüklenen dosya OCSF şemasına uygun değil veya eksik alanlar içeriyor. Lütfen konsolu kontrol edin.';
          this.rawData = [];
          console.error('Şema doğrulama hatası: Yüklenen veriler OCSF temel şemasına uymuyor.');
          processedData.forEach((item, index) => {
            if (item && !this.validateSchema(item)) { 
              console.error(`Geçersiz obje [${index}]:`, item);
            }
          });
        }
      } catch (e: any) {
        this.errorMessage = 'JSON ayrıştırma hatası: Geçersiz dosya formatı. Detaylar için konsolu kontrol edin.';
        this.rawData = [];
        console.error('JSON ayrıştırma hatası:', e);
      }
    };

    reader.readAsText(file);
  }

  validateSchema(obj: any): boolean {
    const requiredBaseFields = [
      'time', 'class_uid', 'class_name', 'category_uid', 'category_name',
      'severity_id', 'severity', 'type_uid', 'type_name'
    ];

    for (const field of requiredBaseFields) {
      if (!(field in obj) || obj[field] === null || obj[field] === undefined) {
        console.warn(`Missing or undefined required field: ${field} in object:`, obj);
        return false;
      }
      if (field === 'time' && typeof obj[field] !== 'string') {
        console.warn(`Invalid type for field: ${field}. Expected string, got ${typeof obj[field]}. Object:`, obj);
        return false;
      }
      if (['class_uid', 'category_uid', 'severity_id', 'type_uid'].includes(field) && typeof obj[field] !== 'number') {
        console.warn(`Invalid type for field: ${field}. Expected number, got ${typeof obj[field]}. Object:`, obj);
        return false;
      }
      if (['class_name', 'category_name', 'severity', 'type_name'].includes(field) && typeof obj[field] !== 'string') {
        console.warn(`Invalid type for field: ${field}. Expected string, got ${typeof obj[field]}. Object:`, obj);
        return false;
      }
    }

    if (obj.activity_id !== undefined && typeof obj.activity_id !== 'number') {
      console.warn(`Invalid type for optional field: activity_id. Expected number, got ${typeof obj.activity_id}. Object:`, obj);
      return false;
    }
    if (obj.activity_name !== undefined && typeof obj.activity_name !== 'string') {
      console.warn(`Invalid type for optional field: activity_name. Expected string, got ${typeof obj.activity_name}. Object:`, obj);
      return false;
    }

    const srcIp = this.getSrcIp(obj);
    if (srcIp !== undefined && typeof srcIp !== 'string') {
        console.warn(`Invalid type for optional field: src_ip. Expected string, got ${typeof srcIp}. Object:`, obj);
        return false;
    }

    if (obj.user !== undefined && (typeof obj.user !== 'object' || obj.user === null)) {
      console.warn(`Invalid type for optional field: user. Expected object, got ${typeof obj.user}. Object:`, obj);
      return false;
    }
    if (obj.user && obj.user.name !== undefined && typeof obj.user.name !== 'string') {
      console.warn(`Invalid type for optional field: user.name. Expected string, got ${typeof obj.user.name}. Object:`, obj);
      return false;
    }

    return true;
  }

  private getSrcIp(item: any): string | undefined {
    if (item.src_ip) {
      return item.src_ip;
    }
    if (item.connection_info && item.connection_info.src_ip) {
      return item.connection_info.src_ip;
    }
    if (item.device && item.device.ip_address) {
      return item.device.ip_address;
    }
    if (item.dst_endpoint && item.dst_endpoint.ip_address) {
      return item.dst_endpoint.ip_address;
    }
    if (item.src_endpoint && item.src_endpoint.ip_address) {
      return item.src_endpoint.ip_address;
    }
    if (item.ip_address) {
        return item.ip_address;
    }
    return undefined;
  }


  extractUniqueFilterValues(): void {
    const classUids = new Set<string>();
    const srcIps = new Set<string>();
    const users = new Set<string>();
    const severities = new Set<string>();

    this.rawData.forEach(item => {
      if (item.class_uid !== undefined) classUids.add(item.class_uid.toString());
      
      const srcIp = this.getSrcIp(item); 
      if (srcIp) srcIps.add(srcIp);

      if (item.user && item.user.name) users.add(item.user.name);
      if (item.severity) severities.add(item.severity);
    });

    this.uniqueClassUids = Array.from(classUids).sort();
    this.uniqueSrcIps = Array.from(srcIps).sort();
    this.uniqueUsers = Array.from(users).sort();
    this.uniqueSeverities = Array.from(severities).sort();
  }

  resetFilters(): void {
    this.filter = {
      class_uid: '',
      src_ip: '',
      user: '',
      severity: '',
      dateFrom: '',
      dateTo: ''
    };
    this.onFilterChange();
  }

  onFilterChange(): void {
    const total = this.filteredData.length;

    if (total === 0) {
      this.chartLabels = [];
      this.chartData = [];
      this.pieLabels = [];
      this.pieData = [];
      this.heatmapData = [];
      this.barLabels = [];
      this.barData = [];
      return;
    }


    if (total > 100000) {
      const worker = new Worker(new URL('../../workers/data-processor.worker', import.meta.url), { type: 'module' });

      worker.onmessage = ({ data }) => {
        this.chartLabels = data.chartLabels;
        this.chartData = data.chartData;
        this.pieLabels = data.pieLabels;
        this.pieData = data.pieData;
        this.setHeatmapOptions(data.heatmapData);
        this.barLabels = data.barLabels;
        this.barData = data.barData;
        worker.terminate();
      };

      worker.postMessage(this.filteredData);
    } else {
      this.processDataForLineChart();
      this.processDataForPieChart();
      this.processDataForHeatmap();
      this.processDataForBarChart();
    }
  }

  processDataForLineChart(): void {
    const map = new Map<string, number>();

    const timestamps = this.filteredData.map(i => new Date(i.time).getTime());
    if (timestamps.length === 0) {
      this.chartLabels = [];
      this.chartData = [];
      return;
    }
    const min = Math.min(...timestamps);
    const max = Math.max(...timestamps);
    const rangeMinutes = (max - min) / 1000 / 60;

    let groupMinutes = 60;
    if (rangeMinutes < 180) groupMinutes = 10;
    else if (rangeMinutes < 720) groupMinutes = 30;

    for (const item of this.filteredData) {
      const date = new Date(item.time);
      const roundedMinutes = Math.floor(date.getMinutes() / groupMinutes) * groupMinutes;
      date.setMinutes(roundedMinutes, 0, 0);
      const key = date.toISOString().slice(0, 16);
      map.set(key, (map.get(key) || 0) + 1);
    }

    const sorted = Array.from(map.entries()).sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime());
    this.chartLabels = sorted.map(e => {
      const date = new Date(e[0]);
      return date.toLocaleString('tr-TR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    });
    this.chartData = sorted.map(e => e[1]);
  }

  processDataForPieChart(): void {
    const counts = new Map<string, number>();
    for (const item of this.filteredData) {
      const className = item.class_name || (item.class_uid ? item.class_uid.toString() : 'UNKNOWN');
      counts.set(className, (counts.get(className) || 0) + 1);
    }
    this.pieLabels = Array.from(counts.keys());
    this.pieData = Array.from(counts.values());
  }

  processDataForHeatmap(): void {
    const heatmapGrid = Array.from({ length: 7 }, () => Array(24).fill(0));
    for (const item of this.filteredData) {
      const date = new Date(item.time);
      heatmapGrid[date.getDay()][date.getHours()]++;
    }
    const data = [];
    for (let d = 0; d < 7; d++) {
      for (let h = 0; h < 24; h++) {
        data.push([h, d, heatmapGrid[d][h]]);
      }
    }
    this.setHeatmapOptions(data);
  }

  setHeatmapOptions(data: number[][]): void {
    this.heatmapData = data;
    const maxVal = data.length > 0 ? Math.max(...data.map(v => v[2])) : 0;
    this.heatmapOptions = {
      tooltip: {
        position: 'top',
        formatter: (params: any) =>
          `Saat: ${params.value[0]}:00<br>Gün: ${this.dayNames[params.value[1]]}<br>Olay: ${params.value[2]}`
      },
      grid: { height: '70%', top: '10%' },
      xAxis: {
        type: 'category',
        data: Array.from({ length: 24 }, (_, i) => `${i}:00`),
        splitArea: { show: true }
      },
      yAxis: {
        type: 'category',
        data: this.dayNames,
        splitArea: { show: true }
      },
      visualMap: {
        min: 0,
        max: Math.ceil(maxVal * 1.1) || 1,
        calculable: true,
        orient: 'horizontal',
        left: 'center',
        bottom: '0'
      },
      series: [{
        name: 'Event Count',
        type: 'heatmap',
        data,
        label: { show: false },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }]
    };
  }

  processDataForBarChart(): void {
    console.log('processDataForBarChart çalışıyor. filteredData:', this.filteredData);
    const counts = new Map<string, number>();
    for (const item of this.filteredData) {
      const ip = this.getSrcIp(item); 
      if (!ip) {
        console.warn('Item without src_ip:', item);
        continue;
      }
      counts.set(ip, (counts.get(ip) || 0) + 1);
    }
    console.log('IP counts:', counts);
    const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 10);
    this.barLabels = sorted.map(entry => entry[0]);
    this.barData = sorted.map(entry => entry[1]);
    console.log('Bar chart labels:', this.barLabels);
    console.log('Bar chart data:', this.barData);
  }

  downloadPDF(): void {
    const charts = document.querySelectorAll('canvas');
    const promises = Array.from(charts).map((canvas) =>
      new Promise((resolve) => resolve((canvas as HTMLCanvasElement).toDataURL('image/png')))
    );
    Promise.all(promises).then((images: any[]) => {
      const docDefinition: any = {
        content: [
          { text: 'Telemetry Report', style: 'header' },
          ...images.map((img) => ({ image: img, width: 500, margin: [0, 10, 0, 10] }))
        ],
        styles: {
          header: { fontSize: 18, bold: true, margin: [0, 0, 0, 10] }
        }
      };
      pdfMake.createPdf(docDefinition).download('telemetry-report.pdf');
    });
  }

  downloadJSON(): void {
    const json = JSON.stringify(this.filteredData, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    saveAs(blob, 'telemetry-data.json');
  }

  downloadCSV(): void {
    if (this.filteredData.length === 0) return;
    const header = Object.keys(this.filteredData[0]).join(',');
    const rows = this.filteredData.map((row) =>
      Object.values(row).map((v) => {
        if (typeof v === 'object' && v !== null) {
          return JSON.stringify(v).replace(/"/g, '""');
        }
        return `"${v}"`;
      }).join(',')
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'telemetry-data.csv');
  }
}
