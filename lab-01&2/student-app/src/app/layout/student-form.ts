import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../Interfaces/istudent';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { InputNumberModule } from 'primeng/inputnumber';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, InputNumberModule],
  template: `
    <mat-card style="max-width: 500px; padding: 20px; margin-bottom: 20px;">
      <mat-card-header><mat-card-title>Add New Student</mat-card-title></mat-card-header>
      <mat-card-content style="display: flex; flex-direction: column; gap: 10px; margin-top: 15px;">
        <mat-form-field appearance="outline">
          <mat-label>Student Name</mat-label>
          <input matInput [(ngModel)]="newStudent.name">
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Track</mat-label>
          <input matInput [(ngModel)]="newStudent.track">
        </mat-form-field>
        <p-inputNumber [(ngModel)]="newStudent.grade" suffix="%" placeholder="Grade"></p-inputNumber>
      </mat-card-content>
      <mat-card-actions>
        <button mat-raised-button color="primary" (click)="onAdd()">
          <mat-icon>add</mat-icon> Add Student
        </button>
      </mat-card-actions>
    </mat-card>
  `
})
export class StudentFormComponent {
  newStudent: Student = { name: '', track: '', grade: 0 };
  
  @Output() studentAdded = new EventEmitter<Student>(); 

  onAdd() {
    if (this.newStudent.name && this.newStudent.track) {
      this.studentAdded.emit({ ...this.newStudent });
      this.newStudent = { name: '', track: '', grade: 0 };
    }
  }
}