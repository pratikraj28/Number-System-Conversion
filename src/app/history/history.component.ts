import { Component } from '@angular/core';

interface Conversion {
  number: string;
  baseFrom: number;
  baseTo: number;
  result: string;
}

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css']
})
export class HistoryComponent {
  // An array to store the conversion history
  history: Conversion[] = [];

  // This method will be called when a new conversion is added
  addToHistory(conversion: Conversion) {
    this.history.push(conversion);
  }

  // Returns the conversion history
  getHistory() {
    return this.history;
  }
}
