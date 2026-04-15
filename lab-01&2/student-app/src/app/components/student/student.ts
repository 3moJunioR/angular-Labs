import { Component } from '@angular/core';
import { Student as IStudent, Student } from '../../Interfaces/istudent';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [
    TableModule,
     TagModule,
     ButtonModule,
     CommonModule
  ],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class StudentComponent { 
  students: Student[] = [
    { name: 'Mo Wahba', track: 'Dot Net', grade: 95 },
    { name: '3mo Tareq', track: 'go', grade: 98 }
  ];
}
