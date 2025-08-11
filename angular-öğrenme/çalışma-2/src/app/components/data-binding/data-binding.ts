import { Component } from '@angular/core';

@Component({
  selector: 'app-data-binding',
  imports: [],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {

  courseName: string = 'Angular';

  productPrice: number = 100;

  constructor() {
  }

  showWelcomeMessage() {
    alert('Welcome to Angular Data Binding!');
  }

  changeCourseName() {
    this.courseName = 'React';
  }

  onCityChange() {
    alert('City changed!');
  }
}
