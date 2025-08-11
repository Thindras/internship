import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Model } from './model';
import { TodoItem } from './model';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    FormsModule,
    TranslateModule
  ],
  templateUrl: './todoapp.html',
  styleUrl: './todoapp.css',
})
export class Todoapp {
  model = new Model();
  isDisplay = false;


  getItems(): TodoItem[] {
    if (this.isDisplay) {
      return this.model.items;
    }
    return this.model.items.filter(item => !item.action);
  }

  addItem(value: string) {
    if (value!= '') {
     this.model.items.push(new TodoItem(value, false));
    }
  }
}
