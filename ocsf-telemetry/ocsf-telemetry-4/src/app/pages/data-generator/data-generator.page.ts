import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { OcsfDataGeneratorService } from '@services/ocsf-data-generator.service';
import * as OCSF from '@models/ocsf.model';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-data-generator',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './data-generator.page.html',
  styleUrls: ['./data-generator.page.scss']
})
export class DataGeneratorPage implements OnInit {

  ocsfClasses: { name: string, uid: OCSF.OcsfClassUid }[] = [];
  selectedClassUid: OCSF.OcsfClassUid = OCSF.OcsfClassUid.FILE_SYSTEM_ACTIVITY;
  numberOfRecords: number = 10;

  generatedData: OCSF.OcsfEvent[] = [];
  isLoading: boolean = false;
  generationTime: number = 0;
  message: string = '';
  messageType: 'success' | 'danger' | '' = '';

  constructor(private ocsfDataGenerator: OcsfDataGeneratorService) { }

  ngOnInit(): void {
    this.ocsfClasses = Object.keys(OCSF.OcsfClassUid)
      .filter(key => !isNaN(Number(OCSF.OcsfClassUid[key as any])))
      .map(key => ({
        name: key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        uid: OCSF.OcsfClassUid[key as any] as unknown as OCSF.OcsfClassUid
      }));
  }

  generateTestData(): void {
    this.message = '';
    this.messageType = '';

    if (!this.selectedClassUid || this.numberOfRecords <= 0) {
      this.message = 'Lütfen geçerli bir OCSF sınıfı ve üretilecek kayıt sayısı girin.';
      this.messageType = 'danger';
      return;
    }

    this.isLoading = true;
    this.generatedData = [];
    const startTime = performance.now();

    this.ocsfDataGenerator.generateData(this.selectedClassUid, this.numberOfRecords).subscribe({
      next: (data) => {
        this.generatedData = data;
        const endTime = performance.now();
        this.generationTime = parseFloat(((endTime - startTime) / 1000).toFixed(2));
        this.message = `${this.generatedData.length} kayıt ${this.generationTime} saniyede başarıyla üretildi.`;
        this.messageType = 'success';
      },
      error: (err) => {
        console.error('Veri üretilirken hata oluştu:', err);
        this.message = 'Veri üretilirken bir hata oluştu. Lütfen konsolu kontrol edin.';
        this.messageType = 'danger';
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  downloadJson(): void {
    if (this.generatedData.length === 0) {
      this.message = 'Üretilmiş veri bulunmamaktadır. Lütfen önce veri üretin.';
      this.messageType = 'danger';
      return;
    }

    const json = JSON.stringify(this.generatedData, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const className = this.ocsfClasses.find(c => c.uid === this.selectedClassUid)?.name.replace(/ /g, '_') || 'data';
    saveAs(blob, `ocsf_${className}_${this.numberOfRecords}_records.json`);
  }
}
