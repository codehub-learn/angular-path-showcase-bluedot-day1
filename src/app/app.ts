import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MyFirstComponent } from './features/my-first-component/my-first-component';
import { MySecondComponent } from './features/my-second-component/my-second-component';
import { MyThirdComponent } from './features/my-third-component/my-third-component';
import { MyFourthComponent } from './features/my-fourth-component/my-fourth-component';
import { InputOutputParent } from "./features/input-output-parent/input-output-parent";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MyFirstComponent, MySecondComponent, MyThirdComponent, MyFourthComponent, InputOutputParent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  isVisible: boolean = false;

  sayHello(): void{
    console.log("Hello in console");
  }

  setVisibility() {
   //let isVisible: boolean = true;
    this.isVisible = !this.isVisible;
    // if(true) {
    //   this.isVisible = false
    // } else if (false) {
    //   this.isVisible = true;
    // }
  }
}
