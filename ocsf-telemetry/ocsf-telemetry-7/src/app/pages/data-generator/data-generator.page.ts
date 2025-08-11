import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OcsfDataGeneratorService } from '../../services/ocsf-data-generator.service';
import * as OCSF from '@models/ocsf';
import { saveAs } from 'file-saver';
import { TranslateModule } from '@ngx-translate/core';

interface OcsfClassGroup {
  category: string;
  classes: { name: string, uid: OCSF.OcsfClassUid }[];
}

@Component({
  selector: 'app-data-generator',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './data-generator.page.html',
  styleUrls: ['./data-generator.page.scss']
})
export class DataGeneratorPage implements OnInit {

  ocsfClassGroups: OcsfClassGroup[] = [];
  selectedClassUid: OCSF.OcsfClassUid = OCSF.OcsfClassUid.FILE_SYSTEM_ACTIVITY;
  numberOfRecords: number = 10;
  generatedData: OCSF.OcsfEvent[] = [];
  isLoading: boolean = false;
  generationTime: number = 0;
  message: string = '';
  messageType: 'success' | 'danger' | '' = '';

  constructor(private ocsfDataGenerator: OcsfDataGeneratorService) { }

  ngOnInit(): void {
    const classList = Object.keys(OCSF.OcsfClassUid)
      .filter(key => !isNaN(Number(OCSF.OcsfClassUid[key as any])))
      .map(key => {
        const name = key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        const uid = OCSF.OcsfClassUid[key as keyof typeof OCSF.OcsfClassUid] as OCSF.OcsfClassUid;
        return { name, uid };
      });

    const groups: { [key: string]: { name: string, uid: OCSF.OcsfClassUid }[] } = {};
    for (const ocsfClass of classList) {
        const categoryName = this.getCategoryNameForClass(ocsfClass.uid);
        if (!groups[categoryName]) {
            groups[categoryName] = [];
        }
        groups[categoryName].push(ocsfClass);
    }

    this.ocsfClassGroups = Object.keys(groups).map(category => ({
        category,
        classes: groups[category].sort((a,b) => a.name.localeCompare(b.name)) 
    }));

    this.ocsfClassGroups.sort((a, b) => {
        const numA = parseInt(a.category.match(/\[(\d+)\]/)?.[1] || '99', 10);
        const numB = parseInt(b.category.match(/\[(\d+)\]/)?.[1] || '99', 10);
        return numA - numB;
    });
  }

  private getCategoryNameForClass(classUid: OCSF.OcsfClassUid): string {
    const uidStr = classUid.toString();
    if (uidStr.startsWith('1')) return 'System Activity [1]';
    if (uidStr.startsWith('2')) return 'Findings [2]';
    if (uidStr.startsWith('3')) return 'Identity & Access Management [3]';
    if (uidStr.startsWith('4')) return 'Network Activity [4]';
    if (uidStr.startsWith('5')) return 'Discovery [5]';
    if (uidStr.startsWith('6')) return 'Application Activity [6]';
    if (uidStr.startsWith('7')) return 'Remediation [7]';
    if (uidStr.startsWith('8')) return 'Unmanned Systems [8]';
    return 'Other';
  }

  generateTestData(): void {
    if (!this.selectedClassUid || this.numberOfRecords <= 0) {
      this.message = 'Lütfen geçerli bir OCSF sınıfı ve üretilecek kayıt sayısı girin.';
      this.messageType = 'danger';
      return;
    }

    this.isLoading = true;
    this.generatedData = [];
    const startTime = performance.now();

    const classUidAsNumber = parseInt(this.selectedClassUid.toString(), 10);

    this.ocsfDataGenerator.generateData(classUidAsNumber, this.numberOfRecords).subscribe({
      next: (data) => {
        this.generatedData = data;
        const endTime = performance.now();
        this.generationTime = parseFloat(((endTime - startTime) / 1000).toFixed(2));
        this.message = `${this.generatedData.length} kayıt ${this.generationTime} saniyede başarıyla üretildi.`;
        this.messageType = 'success';
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Veri üretilirken hata oluştu:', err);
        this.message = 'Veri üretilirken bir hata oluştu.';
        this.messageType = 'danger';
        this.isLoading = false;
      }
    });
  }

  downloadJson(): void {
    if (this.generatedData.length === 0) return;

    const json = JSON.stringify(this.generatedData, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    
    let className = 'data';
    for (const group of this.ocsfClassGroups) {
        const foundClass = group.classes.find(c => c.uid == this.selectedClassUid);
        if (foundClass) {
            className = foundClass.name.replace(/ /g, '_');
            break;
        }
    }
    
    saveAs(blob, `ocsf_${className}_${this.numberOfRecords}_records.json`);
  }
}
