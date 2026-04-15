import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryComponent } from '../category/category';
import { ProductsComponent } from '../product/product';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [
    CommonModule,
    CategoryComponent,
    ProductsComponent
  ],
  templateUrl: './order.html', 
  styleUrl: './order.css' 
})
export class OrderComponent {
  catIdForFilter: number = 0;
  totalOrderPrice: number = 0;
}