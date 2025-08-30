import { Component } from '@angular/core';

@Component({
  selector: 'app-queue-visualization',
  templateUrl: './queue-visualization.component.html',
  styleUrls: ['./queue-visualization.component.css']
})
export class QueueVisualizationComponent {
  queue: number[] = [];
  currentElement: number | null = null;
  inputNumber: string = '';

  // Add a number to the queue
  enqueue() {
    const numberToAdd = parseInt(this.inputNumber, 10);
    if (!isNaN(numberToAdd)) {
      this.queue.push(numberToAdd);
      this.inputNumber = '';
    }
  }

  // Remove a number from the queue (FIFO)
  dequeue() {
    if (this.queue.length > 0) {
      this.currentElement = this.queue.shift() || null;
    } else {
      this.currentElement = null;
    }
  }

  // Check if the queue is empty
  isQueueEmpty(): boolean {
    return this.queue.length === 0;
  }
}
