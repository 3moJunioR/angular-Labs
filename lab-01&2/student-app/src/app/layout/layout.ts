import { Component } from '@angular/core';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';  
import { StudentFormComponent } from './student-form';
import { StudentTableComponent } from './student-table';   
import { Student } from '../Interfaces/istudent';


@Component({
  selector: 'app-layout',
  standalone: true,
  providers: [MessageService],
  imports: [StudentFormComponent, StudentTableComponent, ToastModule], 
  templateUrl: './layout.html',
})
export class Layout {
  studentsList: Student[] = [
    { name: 'Mo Wahba', track: 'Dot Net', grade: 95 }
  ];

  constructor(private messageService: MessageService) {}

  addNewStudent(student: Student) {
    this.studentsList.push(student);
    this.messageService.add({ severity: 'success', summary: 'done', detail: 'Student added!' });
  }

  deleteStudent(index: number) {
    this.studentsList.splice(index, 1);
    this.messageService.add({ severity: 'error', summary: 'deleted', detail: 'Student removed!' });
  }
}