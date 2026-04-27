import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-input-child',
  imports: [],
  templateUrl: './input-child.html',
  styleUrl: './input-child.scss',
})
export class InputChild {
  @Input() name?: string;
}
