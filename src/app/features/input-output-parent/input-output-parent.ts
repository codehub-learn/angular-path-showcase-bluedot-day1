import { Component } from '@angular/core';
import { InputChild } from './components/input-child/input-child';
import { OutputChild } from './components/output-child/output-child';

@Component({
  selector: 'app-input-output-parent',
  imports: [InputChild, OutputChild],
  templateUrl: './input-output-parent.html',
  styleUrl: './input-output-parent.scss',
})
export class InputOutputParent {

  handleButtonEvent(event: string) {
    console.log("child has clicked the button");
    console.log(event);
  }
}
