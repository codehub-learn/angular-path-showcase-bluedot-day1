import { Component } from '@angular/core';

@Component({
  selector: 'app-my-third-component',
  imports: [],
  templateUrl: './my-third-component.html',
  styleUrl: './my-third-component.scss',
})
export class MyThirdComponent {
  name?: string;
  uppercaseName?: string

  constructor() {
    console.log("hello from constructor");
    //this.setName();
  }

  setName(): void {
    this.uppercaseName = this.name?.toUpperCase();
  }

  printToConsole(){
    console.log("hello from console");
  }
}
