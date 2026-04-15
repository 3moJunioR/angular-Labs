import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../Services/student-service';
import { IStudent } from '../../Models/istudent';
import { IAddStudent } from '../../Models/istudent-add';
import { IUpdateStudent } from '../../Models/istudent-update';

@Component({
  selector: 'app-student',
  imports: [FormsModule],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class Student implements OnInit {
  private studentService = inject(StudentService);
  Students = signal<IStudent[]>([]);
  errorMessage = signal('');

  studentModel: IAddStudent & IUpdateStudent = {
    id: 0,
    name: '',
    address: '',
    age: 1,
    departmentId: 1,
  };
  isEditMode = false;

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.GetAllStudents().subscribe({
      next: (res) => this.Students.set(res),
      error: (err) => this.errorMessage.set(err.error || 'Failed to load students'),
    });
  }

  submit(): void {
    if (this.isEditMode) {
      this.studentService
        .UpdateStudent(this.studentModel.id, this.studentModel)
        .subscribe({
          next: () => {
            this.resetForm();
            this.loadStudents();
          },
          error: (err) => this.errorMessage.set(err.error || 'Failed to update student'),
        });
      return;
    }

    this.studentService
      .AddStudent(this.studentModel)
      .subscribe({
        next: () => {
          this.resetForm();
          this.loadStudents();
        },
        error: (err) => this.errorMessage.set(err.error || 'Failed to add student'),
      });
  }

  edit(item: IStudent): void {
    this.studentModel = {
      id: item.id,
      name: item.fullName,
      address: item.address,
      age: item.age,
      departmentId: this.studentModel.departmentId,
    };
    this.isEditMode = true;
    this.errorMessage.set('Set Department Id then click Update.');
  }

  delete(id: number): void {
    this.studentService.DeleteStudent(id).subscribe({
      next: () => this.loadStudents(),
      error: (err) => this.errorMessage.set(err.error || 'Failed to delete student'),
    });
  }

  resetForm(): void {
    this.studentModel = {
      id: 0,
      name: '',
      address: '',
      age: 1,
      departmentId: 1,
    };
    this.isEditMode = false;
    this.errorMessage.set('');
  }

}
