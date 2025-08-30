import { Component } from '@angular/core';

@Component({
  selector: 'app-conversion-tool',
  templateUrl: './conversion-tool.component.html',
  styleUrls: ['./conversion-tool.component.css']
})
export class ConversionToolComponent {
  number: string = ''; // Holds the user input number
  baseFrom: number = 10; // Default base to convert from
  baseTo: number = 2; // Default base to convert to
  result: string | null = null; // Stores the conversion result
  errorMessage: string | null = null; // Error handling message

  convert() {
    if (!this.isValidInput(this.number, this.baseFrom)) {
      this.errorMessage = 'Invalid input number for the base specified.';
      this.result = null;
      return;
    }

    const parsedNumber = parseInt(this.number, this.baseFrom);
    if (isNaN(parsedNumber)) {
      this.errorMessage = 'Conversion failed. Please check the input.';
      this.result = null;
      return;
    }

    this.result = parsedNumber.toString(this.baseTo);
    this.errorMessage = null;
  }

  // Validates if the input is valid for the given base
  isValidInput(number: string, base: number): boolean {
    const regex = new RegExp(`^[0-${base - 1}]+$`);
    return regex.test(number);
  }
}
