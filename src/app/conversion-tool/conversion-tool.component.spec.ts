import { Component } from '@angular/core';
import { NgIf } from '@angular/common';  // <-- Add this import

@Component({
  selector: 'app-conversion-tool',
  standalone: true,
  imports: [NgIf],  // <-- Add NgIf here
  templateUrl: './conversion-tool.component.html',
  styleUrls: ['./conversion-tool.component.css'],
})
export class ConversionToolComponent {
  result: string | null = null; // Initialize result

  convert() {
    // Conversion logic here
  }
}
