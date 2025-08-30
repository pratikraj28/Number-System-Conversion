import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HistoryService {
  private history: any[] = [];

  // Add a new conversion to history
  addConversion(conversion: any) {
    this.history.push(conversion);
  }

  // Get the conversion history
  getHistory() {
    return this.history;
  }
}
