import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-output-child',
  imports: [],
  templateUrl: './output-child.html',
  styleUrl: './output-child.scss',
})
export class OutputChild {
  @Output() buttonEventEmitter = new EventEmitter<string>();

  buttonClicked(): void {
    console.log("Button was clicked");
    this.buttonEventEmitter.emit("Button was clicked");
  }
}
