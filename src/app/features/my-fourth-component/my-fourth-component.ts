import { NgClass, NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-my-fourth-component',
  imports: [NgStyle, NgClass, FormsModule],
  templateUrl: './my-fourth-component.html',
  styleUrl: './my-fourth-component.scss',
})
export class MyFourthComponent {
  hello = "<h1>test</h1>"
  divTitle = "Hello from div title"
  stylisedElement = false;
  inputFromUser?: string;
}
