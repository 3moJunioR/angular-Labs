import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Course } from '../../Interfaces/Course';
import { CoursesComponent } from '../courses/courses';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, //CoursesComponent
  ],
  templateUrl: './product.html' 
})
export class ProductsComponent {
  @Input() selectedCatId: number = 0; 
  @Output() priceAdded = new EventEmitter<number>(); 

  allCourses: Course[] =  [
  { 
    id: 1, title: 'C#',instructor: 'Mohamed Wahba', 
    price: 1000, seats: 5,  catId: 1,  category: 'Programming',  image: 'assets/elraye.png' 
  },
  { 
    id: 2, title: 'UI',  instructor: 'Wahba', price: 800, seats: 2,   catId: 2, 
    category: 'Design',   
    image: 'assets/elraye.png' 
  }
];

  buy(price: number) {
    this.priceAdded.emit(price); 
  }
}