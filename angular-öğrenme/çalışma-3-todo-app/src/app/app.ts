import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Model } from './model';
import { TodoItem } from './model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  model = new Model();
  isDisplay = false;

  getName() {
    return this.model.user;
  }

  getItems() {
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
