import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { FooterComponent } from './footer';          
import { HeaderComponent } from './header';         
import { Layout } from './layout/layout';         
import { CoursesComponent } from './components/courses/courses';
import { OrderComponent } from './components/order/order';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Layout, 
    HeaderComponent,
    CommonModule,
    FooterComponent, 
    MatToolbarModule,
    OrderComponent,
   CoursesComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'student-app';
}