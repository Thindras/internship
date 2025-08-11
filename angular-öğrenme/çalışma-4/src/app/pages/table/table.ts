import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-table',
  imports: [CommonModule, TranslateModule],
  templateUrl: './table.html',
  styleUrl: './table.css'
})
export class Table {

  data = [
    { ad: 'Ahmet', soyad: 'Yılmaz', yas: 30 },
    { ad: 'Mehmet', soyad: 'Demir', yas: 25 },
    { ad: 'Ayşe', soyad: 'Kara', yas: 28 }
  ];
}
