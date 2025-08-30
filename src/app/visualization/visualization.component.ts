import { Component } from '@angular/core';

@Component({
  selector: 'app-visualization',
  templateUrl: './visualization.component.html',
  styleUrls: ['./visualization.component.css']
})
export class VisualizationComponent {
  inputNumber: string = '';
  baseFrom: number = 10;
  baseTo: number = 2;
  result: string | null = null;
  steps: string[] = [];

  convert() {
    const parsedNumber = parseInt(this.inputNumber, this.baseFrom);
    if (isNaN(parsedNumber)) {
      this.result = 'Invalid input!';
      return;
    }

    this.result = parsedNumber.toString(this.baseTo);
    this.visualizeSteps(parsedNumber);
  }

  // Visualize the conversion steps using stack-like operations (as an example)
  visualizeSteps(number: number) {
    this.steps = [];
    let num = number;

    while (num > 0) {
      const remainder = num % this.baseTo;
      this.steps.push(`Step: Divide ${num} by ${this.baseTo} → Remainder: ${remainder}`);
      num = Math.floor(num / this.baseTo);
    }
  }
}
