import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../../shared/navbar/navbar';
import { ThemeService } from '../../theme.service';
import { OcsfSchemaService, OcsfSchema } from '../../services/ocsf-schema.service';
import { RandomDataGenerator } from '../../utils/random-data-generator';
import { CommonModule } from '@angular/common';
import { EChartsOption } from 'echarts';
import { NgxEchartsModule } from 'ngx-echarts';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-telemetry-page',
  standalone: true,
  imports: [
    Navbar,
    FormsModule,
    CommonModule,
    NgxEchartsModule,
    TranslateModule
  ],
  templateUrl: './telemetry.page.html',
  styleUrls: ['./telemetry.page.scss'],
})
export class TelemetryPage implements OnInit, OnDestroy {
  public schemas: OcsfSchema[] = [];
  public generateCount: number = 1000;
  public rawData: any[] = [];
  public errorMessage: string = '';

  // Kategori ve Sınıf Filtreleme için
  public uniqueCategories: string[] = [];
  public selectedCategory: string = 'Tümü';
  public uniqueNames: string[] = [];
  public selectedName: string = 'Tümü';

  // Eklenen filtre değişkenleri (Tarih, IP, Kullanıcı, Seviye)
  public filter = {
    dateFrom: '',
    dateTo: '',
    src_ip: '',
    user: '',
    severity: ''
  };

  public uniqueSrcIps: string[] = [];
  public uniqueUsers: string[] = [];
  public uniqueSeverities: string[] = [];

  // Chart için EChartsOption nesneleri
  public lineChartOptions: EChartsOption = {};
  public pieChartOptions: EChartsOption = {};
  public heatmapOptions: EChartsOption = {};
  public barChartOptions: EChartsOption = {};

  // Pie Chart Filtreleme için
  public allPieLabels: string[] = [];
  public selectedPieLabels: string[] = [];
  public showAllPieLabels: boolean = false;

  private dataProcessorWorker: Worker;
  private lastWorkerData: any; // Worker'dan gelen en son işlenmiş veriyi tutar

  constructor(
    private themeService: ThemeService,
    private schemaService: OcsfSchemaService
  ) {
    // Web Worker'ı başlatma ve mesaj dinleyicisini ayarlama
    this.dataProcessorWorker = new Worker(new URL('../../workers/data-processor.worker', import.meta.url));
    this.dataProcessorWorker.onmessage = ({ data }) => {
      this.updateCharts(data);
    };
  }

  // Angular yaşam döngüsü metodu: Component başlatıldığında çalışır
  async ngOnInit(): Promise<void> {
    this.themeService.initTheme(); // Tema servisini başlat
    await this.schemaService.loadAllSchemas(); // OCSF şemalarını yükle
    this.schemas = this.schemaService.getAllSchemas();
    console.log('Yüklenen şemalar:', this.schemas);
  }

  // Angular yaşam döngüsü metodu: Component yok edildiğinde çalışır
  ngOnDestroy(): void {
    this.dataProcessorWorker.terminate(); // Worker'ı sonlandır
  }

  /**
   * Belirtilen sayıda rastgele OCSF verisi üretir ve grafikleri günceller.
   */
  generate(): void {
    if (!this.schemas || this.schemas.length === 0) {
      this.errorMessage = 'Şemalar henüz yüklenmedi.';
      return;
    }
    if (this.generateCount <= 0) {
      this.errorMessage = 'Lütfen pozitif bir sayı giriniz.';
      return;
    }
    this.errorMessage = '';
    this.rawData = []; // Önceki verileri temizle

    // Belirtilen sayıda rastgele veri üret
    for (let i = 0; i < this.generateCount; i++) {
      const randomIndex = Math.floor(Math.random() * this.schemas.length);
      const schema = this.schemas[randomIndex];
      let randomItem: any;

      // Eğer şemaya özel bir veri üretim metodu varsa onu kullan
      if (schema.uid) {
        randomItem = RandomDataGenerator.generateSpecializedData(schema);
      }
      // Özel metot yoksa veya null döndüyse, genel rastgele veri üreticisini kullan
      if (!randomItem) {
        randomItem = RandomDataGenerator.generateRandomDataForSchema(schema);
      }
      this.rawData.push(randomItem); // Üretilen veriyi ham veri dizisine ekle
    }

    // Üretilen veriyi Web Worker'a göndererek grafik verilerinin işlenmesini sağla
    this.dataProcessorWorker.postMessage(this.rawData);
    this.extractUniqueFilterValues(); // Filtre seçeneklerini güncelle
  }

  /**
   * Üretilen ham veriyi JSON formatında indirir.
   */
  downloadGeneratedJSON(): void {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(this.rawData, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `ocsf_data_${Date.now()}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  }

  /**
   * Üretilen ham veriyi CSV formatında indirir.
   */
  downloadGeneratedCSV(): void {
    if (!this.rawData || this.rawData.length === 0) {
      console.warn('CSV indirmek için veri bulunmamaktadır.');
      return;
    }

    const headers = Object.keys(this.rawData[0]); // İlk objenin anahtarlarını başlık olarak al
    const csvContent = "data:text/csv;charset=utf-8,"
      + headers.map(header => `"${header}"`).join(',') + '\n' // Başlık satırı
      + this.rawData.map(row =>
        headers.map(header => {
          let value = row[header];
          if (typeof value === 'object' && value !== null) {
            value = JSON.stringify(value); // Nesneleri JSON string'ine çevir
          }
          // Değerdeki çift tırnakları escaple ve tırnak içine al
          return `"${String(value).replace(/"/g, '""')}"`;
        }).join(',')
      ).join('\n'); // Her satırı birleştir

    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", encodeURI(csvContent));
    downloadAnchorNode.setAttribute("download", `ocsf_data_${Date.now()}.csv`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  }

  /**
   * Grafiklerin bulunduğu alanı PDF olarak indirir.
   */
  downloadPDF(): void {
    // Sadece grafiklerin olduğu konteyneri hedefle
    const chartsContainer = document.querySelector('.charts-container') as HTMLElement;

    if (!chartsContainer) {
      console.error("Grafik konteyneri bulunamadı!");
      return;
    }

    // html2canvas ile div'in görüntüsünü al
    html2canvas(chartsContainer, {
      scale: 2, // Çözünürlüğü artırmak için
      useCORS: true, // Eğer görseller dış kaynaktan geliyorsa
      logging: true, // Konsola loglama
      scrollX: 0, // Yatay kaydırmayı sıfırla
      scrollY: -window.scrollY // Dikey kaydırmayı sıfırla (sayfanın en başına çek)
    }).then(canvas => {
      const imgData = canvas.toDataURL('image/png'); // Canvas'ı PNG resmine dönüştür
      const pdf = new jsPDF('p', 'mm', 'a4'); // Yeni bir PDF dokümanı oluştur
      const imgWidth = 210; // A4 genişliği (mm)
      const pageHeight = 297; // A4 yüksekliği (mm)
      const imgHeight = (canvas.height * imgWidth) / canvas.width; // Resmin PDF'e sığacak yüksekliğini hesapla
      let heightLeft = imgHeight; // Kalan resim yüksekliği

      let position = 0; // Resmin PDF'teki başlangıç pozisyonu

      // İlk sayfaya resmi ekle
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Eğer resim birden fazla sayfaya sığıyorsa, yeni sayfalar ekle
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      pdf.save(`ocsf_dashboard_charts_${Date.now()}.pdf`); // PDF'i kaydet
    }).catch(error => {
      console.error("PDF oluşturulurken hata oluştu:", error);
    });
  }

  /**
   * Ham veriden benzersiz filtre değerlerini çıkarır (kategoriler, isimler, IP'ler, kullanıcılar, seviyeler).
   */
  extractUniqueFilterValues(): void {
    const categories = new Set<string>();
    const names = new Set<string>();
    const srcIps = new Set<string>();
    const users = new Set<string>();
    const severities = new Set<string>();

    // Şemalardan kategori ve isimleri topla
    this.schemas.forEach(schema => {
      if (schema.category) categories.add(schema.category);
      if (schema.name) names.add(schema.name);
    });

    // Ham veriden IP, user, severity değerlerini topla
    this.rawData.forEach(item => {
        if (item.src_ip) srcIps.add(item.src_ip);
        if (item.user) users.add(item.user);
        if (item.severity) severities.add(item.severity);
    });

    // 'Tümü' seçeneğini ekle ve sırala
    this.uniqueCategories = ['Tümü', ...Array.from(categories).sort()];
    this.uniqueNames = ['Tümü', ...Array.from(names).sort()];
    this.uniqueSrcIps = ['Tümü', ...Array.from(srcIps).sort()];
    this.uniqueUsers = ['Tümü', ...Array.from(users).sort()];
    this.uniqueSeverities = ['Tümü', ...Array.from(severities).sort()];
  }

  /**
   * Filtreler değiştiğinde veriyi filtreler ve grafikleri günceller.
   */
  onFilterChange(): void {
    let filteredData = this.rawData;

    // Kategori ve Sınıf filtreleri
    if (this.selectedCategory !== 'Tümü') {
      const schemasInCategory = this.schemas.filter(s => s.category === this.selectedCategory).map(s => s.name);
      filteredData = filteredData.filter(item => schemasInCategory.includes(item.name));
    }
    if (this.selectedName !== 'Tümü') {
      filteredData = filteredData.filter(item => item.name === this.selectedName);
    }

    // Yeni eklenen filtreler (Tarih, IP, Kullanıcı, Seviye)
    if (this.filter.dateFrom) {
      const fromDate = new Date(this.filter.dateFrom).getTime();
      filteredData = filteredData.filter(item => new Date(item.time).getTime() >= fromDate);
    }
    if (this.filter.dateTo) {
      const toDate = new Date(this.filter.dateTo).getTime();
      filteredData = filteredData.filter(item => new Date(item.time).getTime() <= toDate);
    }
    if (this.filter.src_ip && this.filter.src_ip !== 'Tümü') {
      filteredData = filteredData.filter(item => item.src_ip === this.filter.src_ip);
    }
    if (this.filter.user && this.filter.user !== 'Tümü') {
      filteredData = filteredData.filter(item => item.user === this.filter.user);
    }
    if (this.filter.severity && this.filter.severity !== 'Tümü') {
      filteredData = filteredData.filter(item => item.severity === this.filter.severity);
    }

    this.dataProcessorWorker.postMessage(filteredData); // Filtrelenmiş veriyi worker'a gönder
  }

  /**
   * Tüm filtreleri sıfırlar.
   */
  resetFilters(): void {
    this.filter = {
      dateFrom: '',
      dateTo: '',
      src_ip: '',
      user: '',
      severity: ''
    };
    this.selectedCategory = 'Tümü';
    this.selectedName = 'Tümü';
    this.onFilterChange(); // Filtreleri sıfırladıktan sonra grafikleri güncelle
  }

  /**
   * Web Worker'dan gelen işlenmiş verilerle ECharts grafik seçeneklerini günceller.
   * @param data Worker'dan gelen işlenmiş grafik verileri.
   */
  updateCharts(data: any): void {
    this.lastWorkerData = data; // En son işlenmiş veriyi kaydet

    // Pie Chart filtreleme için tüm etiketleri kaydet ve seçilileri güncelle
    this.allPieLabels = data.pieLabels;
    if (this.selectedPieLabels.length === 0 || !this.selectedPieLabels.every(label => this.allPieLabels.includes(label))) {
      this.selectedPieLabels = [...this.allPieLabels];
    } else {
      this.selectedPieLabels = this.selectedPieLabels.filter(label => this.allPieLabels.includes(label));
    }

    // Line Chart Options
    this.lineChartOptions = {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      toolbox: {
        feature: {
          dataView: { show: true, readOnly: false },
          restore: { show: true },
          saveAsImage: { show: true },
          dataZoom: { show: true, yAxisIndex: false }
        }
      },
      xAxis: {
        type: 'category',
        data: data.chartLabels,
        axisLabel: {
          rotate: 45,
          interval: Math.ceil(data.chartLabels.length / 10),
          color: 'var(--text-color)'
        }
      },
      yAxis: {
        type: 'value',
        name: 'Olay Sayısı',
        axisLabel: {
            color: 'var(--text-color)'
        }
      },
      series: [{
        name: 'Olay Hacmi',
        type: 'line',
        smooth: true,
        areaStyle: {
            color: 'var(--primary-color)' 
        },
        itemStyle: {
            color: 'var(--primary-color)' 
        },
        data: data.chartData,
        emphasis: {
            areaStyle: {
                color: 'var(--primary-color)' 
            },
            itemStyle: {
                color: 'var(--primary-color-dark)', 
                borderWidth: 2,
                borderColor: 'var(--text-color)'
            },
            lineStyle: {
                color: 'var(--primary-color-dark)' 
            }
        }
      }],
      grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
      dataZoom: [
        { type: 'inside', start: 0, end: 100 },
        { start: 0, end: 100, handleIcon: 'M10.7,11.9v-1.3H9.3v1.3c-4.9,0.3-9.6,0.3-9.6,0.3V21c0,0.3,0.2,0.6,0.6,0.6h20.2c0.3,0,0.6-0.3,0.6-0.6v-9.1C20.3,12.2,15.6,12.2,10.7,11.9z M19.1,19.9H1.2V12.9H19.1V19.9z', handleSize: '80%', handleStyle: { color: '#fff', shadowBlur: 3, shadowColor: 'rgba(0, 0, 0, 0.6)' } }
      ]
    };

    // Pie Chart Options
    this.pieChartOptions = {
      tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b}: {c} ({d}%)'
      },
      legend: {
        orient: 'vertical',
        right: 'right',
        top: 'center',
        data: this.selectedPieLabels,
        type: 'scroll',
        formatter: (name: string) => {
          const index = data.pieLabels.indexOf(name);
          const value = index !== -1 ? data.pieData[index] : 'N/A';
          return `${name} (${value})`;
        },
        textStyle: {
            color: 'var(--text-color)'
        },
        pageTextStyle: {
            color: 'var(--text-color)'
        },
        pageIconColor: 'var(--primary-color)',
        pageIconInactiveColor: 'var(--border-color)',
      },
      series: [
        {
          name: 'Olay Sınıfı Dağılımı',
          type: 'pie',
          radius: '50%',
          center: ['40%', '50%'],
          avoidLabelOverlap: true,
          label: {
            show: false,
            position: 'outer',
            formatter: '{b} ({d}%)',
            alignTo: 'labelLine',
            overflow: 'truncate',
            minMargin: 5,
            edgeDistance: 10,
            lineHeight: 15,
            color: 'var(--text-color)'
          },
          labelLine: {
            show: false,
            length: 15,
            length2: 15,
          },
          emphasis: {
            label: {
              show: true,
              fontSize: '20',
              fontWeight: 'bold',
              color: 'var(--text-color)'
            },
            itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
          },
          data: data.pieLabels
            .map((label: string, index: number) => {
              const value = data.pieData[index];
              const isSelected = this.selectedPieLabels.includes(label);
              return {
                name: label,
                value: value,
                itemStyle: {
                  opacity: isSelected || label === 'Diğerleri' ? 1 : 0.2
                },
                label: {
                    show: false,
                    opacity: 0
                }
              };
            })
            .filter((item: any) => this.selectedPieLabels.includes(item.name) || item.name === 'Diğerleri')
        }
      ]
    };

    // Heatmap Options
    this.heatmapOptions = {
      tooltip: {
        position: 'top',
        formatter: (params: any) => {
          const days = ['Pazar' , 'Cumartesi' , 'Cuma' , 'Perşembe' , 'Çarşamba' , 'Salı' , 'Pazartesi'];
          return `${days[params.data[1]]} ${params.data[0]}:00 - ${params.value[2]} olay`;
        }
      },
      grid: {
        height: '50%',
        top: '10%',
        left: '10%',
        right: '10%',
        bottom: '10%'
      },
      xAxis: {
        type: 'category',
        data: Array.from({ length: 24 }, (_, i) => `${i}:00`),
        splitArea: { show: true },
        axisLabel: {
            show: true,
            interval: 0,
            rotate: 45,
            color: 'black', 
            fontSize: 12
        },
        axisLine: {
            show: true,
            lineStyle: {
                color: 'black' 
            }
        },
        axisTick: {
            show: true,
            lineStyle: {
                color: 'black' 
            }
        }
      },
      yAxis: {
        type: 'category',
        data: [ 'Pazar' , 'Cumartesi' , 'Cuma' , 'Perşembe' , 'Çarşamba' , 'Salı' , 'Pazartesi' ],
        splitArea: { show: true },
        axisLabel: {
            show: true,
            color: 'black', 
            fontSize: 12
        },
        axisLine: {
            show: true,
            lineStyle: {
                color: 'black' 
            }
        },
        axisTick: {
            show: true,
            lineStyle: {
                color: 'black' 
            }
        }
      },
      visualMap: {
        min: 0,
        max: Math.max(...data.heatmapData.map((d: number[]) => d[2])) || 1,
        calculable: true,
        orient: 'horizontal',
        left: 'center',
        bottom: 'bottom',
        inRange: {
          color: ['#edf8fb', '#b2e2e2', '#66c2a4', '#2ca25f', '#006d2c']
        },
        textStyle: {
            color: 'black' 
        }
      },
      series: [{
        name: 'Olay Yoğunluğu',
        type: 'heatmap',
        data: data.heatmapData,
        label: { show: false },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }]
    };

    // Bar Chart Options
    this.barChartOptions = {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      xAxis: {
        type: 'category',
        data: data.barLabels,
        axisLabel: {
            rotate: 45,
            interval: 0,
            color: 'var(--text-color)'
        }
      },
      yAxis: {
        type: 'value',
        name: 'Olay Sayısı',
        axisLabel: {
            color: 'var(--text-color)'
        }
      },
      series: [{
        name: 'Kaynak IP Dağılımı',
        type: 'bar',
        data: data.barData,
        itemStyle: { color: 'var(--primary-color)' },
        emphasis: {
            itemStyle: {
                color: 'var(--primary-color-dark)',
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
        }
      }],
      grid: { left: '3%', right: '4%', bottom: '20%', containLabel: true },
    };
  }

  /**
   * Pie Chart'ta bir etiketi seçer/seçimini kaldırır.
   * @param label Seçilen/kaldırılan etiketin adı.
   */
  togglePieLabel(label: string): void {
    const index = this.selectedPieLabels.indexOf(label);
    if (index > -1) {
      this.selectedPieLabels.splice(index, 1);
    } else {
      this.selectedPieLabels.push(label);
    }
    if (this.lastWorkerData) {
      this.updateCharts(this.lastWorkerData);
    }
  }

  /**
   * Pie Chart filtreleme listesini genişletir/daraltır ve tüm etiketleri seçer/seçimini kaldırır.
   */
  toggleAllPieLabels(): void {
    this.showAllPieLabels = !this.showAllPieLabels;
    if (this.showAllPieLabels) {
      this.selectedPieLabels = [...this.allPieLabels];
    } else {
      this.selectedPieLabels = [...this.allPieLabels];
    }
    if (this.lastWorkerData) {
      this.updateCharts(this.lastWorkerData);
    }
  }
}