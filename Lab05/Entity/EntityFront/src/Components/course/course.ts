import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CourseService } from '../../Services/course-service';
import { ICourse } from '../../Models/icourse';
import { IAddCourse } from '../../Models/icourse-add';
import { IUpdateCourse } from '../../Models/icourse-update';

@Component({
  selector: 'app-course',
  imports: [FormsModule],
  templateUrl: './course.html',
  styleUrl: './course.css',
})
export class Course implements OnInit {
  private courseService = inject(CourseService);

  courses = signal<ICourse[]>([]);
  errorMessage = signal('');

  courseModel: IAddCourse & IUpdateCourse = {
    id: 0,
    name: '',
    duration: 1,
    topicId: 1,
  };
  isEditMode = false;

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.courseService.getAllCourses().subscribe({
      next: (res) => this.courses.set(res),
      error: (err) => this.errorMessage.set(err.error || 'Failed to load courses'),
    });
  }

  submit(): void {
    if (this.isEditMode) {
      this.courseService
        .updateCourse(this.courseModel.id, this.courseModel)
        .subscribe({
          next: () => {
            this.resetForm();
            this.loadCourses();
          },
          error: (err) => this.errorMessage.set(err.error || 'Failed to update course'),
        });
      return;
    }

    this.courseService
      .addCourse(this.courseModel)
      .subscribe({
        next: () => {
          this.resetForm();
          this.loadCourses();
        },
        error: (err) => this.errorMessage.set(err.error || 'Failed to add course'),
      });
  }

  edit(item: ICourse): void {
    this.courseModel = {
      id: item.id,
      name: item.name,
      duration: item.duration,
      topicId: this.courseModel.topicId,
    };
    this.isEditMode = true;
    this.errorMessage.set('Set Topic Id then click Update.');
  }

  delete(id: number): void {
    this.courseService.deleteCourse(id).subscribe({
      next: () => this.loadCourses(),
      error: (err) => this.errorMessage.set(err.error || 'Failed to delete course'),
    });
  }

  resetForm(): void {
    this.courseModel = {
      id: 0,
      name: '',
      duration: 1,
      topicId: 1,
    };
    this.isEditMode = false;
    this.errorMessage.set('');
  }
}
