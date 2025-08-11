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
      suggestedMax: Math.max(...this.chartData) + 10 // Dinamik maksimum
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
      x: { title: { display: true, text: 'Event Count' } },
      y: { title: { display: true, text: 'IP Address' } }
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

      return (!this.filter.class_uid || item.class_uid === this.filter.class_uid) &&
             (!this.filter.src_ip || item.src_ip === this.filter.src_ip) &&
             (!this.filter.user || item.user === this.filter.user) &&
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
        if (Array.isArray(parsed) && parsed.every(this.validateSchema)) {
          this.rawData = parsed;
          this.errorMessage = '';
          this.extractUniqueFilterValues();
          this.onFilterChange();
        } else {
          this.errorMessage = 'Invalid schema';
          this.rawData = [];
        }
      } catch (e) {
        this.errorMessage = 'Error parsing JSON';
        this.rawData = [];
      }
    };

    reader.readAsText(file);
  }

  validateSchema(obj: any): boolean {
    return obj.time && obj.class_uid && obj.activity_id;
  }

  extractUniqueFilterValues(): void {
    const getUnique = (key: string) => [...new Set(this.rawData.map(i => i[key]).filter(Boolean))];
    this.uniqueClassUids = getUnique('class_uid');
    this.uniqueSrcIps = getUnique('src_ip');
    this.uniqueUsers = getUnique('user');
    this.uniqueSeverities = getUnique('severity');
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
    const min = Math.min(...timestamps);
    const max = Math.max(...timestamps);
    const rangeMinutes = (max - min) / 1000 / 60;

    let groupMinutes = 60;
    if (rangeMinutes < 180) groupMinutes = 10;
    else if (rangeMinutes < 720) groupMinutes = 30;

    for (const item of this.filteredData) {
      const date = new Date(item.time);
      const group = Math.floor(date.getMinutes() / groupMinutes) * groupMinutes;
      const key = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')} ${date.getHours().toString().padStart(2, '0')}:${group.toString().padStart(2, '0')}`;
      map.set(key, (map.get(key) || 0) + 1);
    }

    const sorted = Array.from(map.entries()).sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime());
    this.chartLabels = sorted.map(e => e[0]);
    this.chartData = sorted.map(e => e[1]);
  }

  processDataForPieChart(): void {
    const counts = new Map<string, number>();
    for (const item of this.filteredData) {
      const key = item.class_uid;
      counts.set(key, (counts.get(key) || 0) + 1);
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
    const maxVal = Math.max(...data.map(v => v[2]));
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
        max: Math.ceil(maxVal * 1.1),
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
    const counts = new Map<string, number>();
    for (const item of this.filteredData) {
      const ip = item.src_ip;
      if (!ip) continue;
      counts.set(ip, (counts.get(ip) || 0) + 1);
    }
    const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 10);
    this.barLabels = sorted.map(entry => entry[0]);
    this.barData = sorted.map(entry => entry[1]);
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
      Object.values(row).map((v) => `"${v}"`).join(',')
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'telemetry-data.csv');
  }
}
