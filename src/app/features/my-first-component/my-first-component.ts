import { Component } from '@angular/core';

@Component({
  selector: 'app-my-first-component',
  imports: [],
  templateUrl: './my-first-component.html',
  styleUrl: './my-first-component.scss',
})
export class MyFirstComponent {
  sayHello(): void {
    console.log("Hello from first component");
  }
}
