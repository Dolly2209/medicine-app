
import { Component, OnInit } from '@angular/core';
import { MedicineService } from '../services/Medicine.service';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-medicine',
  standalone: true,  
  imports: [CommonModule,FormsModule],
  templateUrl: './medicine.component.html',
  styleUrl: './medicine.component.css'
})
export class MedicineComponent implements OnInit {

  medicines: any[] = [];
  searchText = '';
  isLoading = true;

  constructor(private service: MedicineService,private cd: ChangeDetectorRef) {}

  ngOnInit() {
      console.log('starting to load data');
       
    this.loadData();
      console.log('finished loading data');
      
      console.log('current medicines:', this.medicines);
  }

 
loadData() {
  this.service.getMedicines(this.searchText)
    .subscribe({
      next: (data) => {
        console.log('API Response:', data);
        if(data.length >0) {
        this.medicines = data;
        this.isLoading = false;
        this.cd.detectChanges();
        }
      },
      error: (err) => {
        this.isLoading = false;
        console.error('API Error:', err);
      }
    });
}


  getRowClass(med: any) {
    const today = new Date();
    const expiry = new Date(med.expiryDate);

    const diffDays = (expiry.getTime() - today.getTime()) / (1000 * 3600 * 24);
    
  if (diffDays < 30) return 'red';
    if (med.quantity < 10) return 'yellow';
    return '';
  }
}


