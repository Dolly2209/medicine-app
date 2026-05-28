import { Component, signal } from '@angular/core';
import { MedicineComponent } from "./medicine/medicine.component";

@Component({
  selector: 'app-root',
  standalone: true,  
  imports: [MedicineComponent],
  template: `<app-medicine></app-medicine>`,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('medicine-ui');
}
