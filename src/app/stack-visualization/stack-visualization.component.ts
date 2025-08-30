import { Component } from '@angular/core';

@Component({
  selector: 'app-stack-visualization',
  templateUrl: './stack-visualization.component.html',
  styleUrls: ['./stack-visualization.component.css']
})
export class StackVisualizationComponent {
  stack: number[] = [];
  currentElement: number | null = null;
  inputNumber: string = '';

  // Add a number to the stack
  push() {
    const numberToAdd = parseInt(this.inputNumber, 10);
    if (!isNaN(numberToAdd)) {
      this.stack.push(numberToAdd);
      this.inputNumber = '';
    }
  }

  // Remove a number from the stack (LIFO)
  pop() {
    if (this.stack.length > 0) {
      this.currentElement = this.stack.pop() || null;
    } else {
      this.currentElement = null;
    }
  }

  // Check if the stack is empty
  isStackEmpty(): boolean {
    return this.stack.length === 0;
  }
}
