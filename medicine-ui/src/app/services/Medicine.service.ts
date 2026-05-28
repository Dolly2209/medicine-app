import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import {  } from '@angular/common/http';


@Injectable({
  providedIn: 'root',
})
export class MedicineService {
  
  private apiUrl = 'http://localhost:5192/api/medicine'; // your API

  constructor(private http: HttpClient) {}

  
getMedicines(search: string = '') {
 
  return this.http.get<any[]>(`${this.apiUrl}?search=${search}`);
}


}
