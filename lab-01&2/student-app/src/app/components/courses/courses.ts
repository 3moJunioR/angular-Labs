import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Course } from '../../Interfaces/Course';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule, ], 
  templateUrl: './courses.html',
  styleUrl: './courses.css'
})
export class CoursesComponent {
  selectedCategory: string = 'All';

  courses: Course[] = [
    { 
      id: 1, title: 'Go', instructor: 'Mohamed Wahba', price: 500, seats: 5, 
      image: 'assets/elraye.png', catId: 1, category: 'Programming',
      skills: ['GoLang', 'Concurrency', 'Backend'] 
    },
    { 
      id: 2, title: 'UI/UX Design', instructor: 'Hossam Ghaly', price: 400, seats: 2, 
      image: 'assets/elraye.png', catId: 2, category: 'Design',
      skills: ['Figma', 'Adobe XD', 'User Research']
    },
    { 
      id: 3, title: 'Digital Marketing', instructor: 'Salma', price: 300, seats: 1, 
      image: 'assets/elraye.png', catId: 3, category: 'Marketing',
      skills: ['SEO', 'Ads', 'Analysis']
    },
    { 
      id: 4, title: 'Clean Architecture', instructor: '3moJunioR', price: 700, seats: 10, 
      image: 'assets/elraye.png', catId: 1, category: 'Programming',
      skills: ['C#', 'Design Patterns', 'Unit Testing']
    },
    { 
      id: 5, title: 'Business Strategy', instructor: 'Ibrahim', price: 600, seats: 0, 
      image: 'assets/elraye.png', catId: 4, category: 'Business',
      skills: ['Planning', 'Management']
    }
  ];

  register(course: Course) {
    if (course.seats > 0) {
      course.seats--;
    }
  }
}