import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category.html', 
  styleUrl: './category.css' 
})
export class CategoryComponent {
  @Output() categoryChanged = new EventEmitter<number>();

  onSelect(event: any) {
    const id = Number(event.target.value);
    this.categoryChanged.emit(id); 
  }
}