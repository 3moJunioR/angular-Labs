import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { Student } from '../Interfaces/istudent'; // تأكد إن الـ I ممسوحة

@Component({
  selector: 'app-student-table',
  standalone: true,
  imports: [TableModule, TagModule, CommonModule],
  template: `
    <p-table [value]="studentsList">
        <ng-template pTemplate="header">
            <tr>
                <th>Name</th>
                <th>Track</th>
                <th>Grade</th>
            </tr>
        </ng-template>
        <ng-template pTemplate="body" let-std>
            <tr>
                <td>{{ std.name }}</td>
                <td><p-tag [value]="std.track" severity="info"></p-tag></td>
                <td>{{ std.grade }}</td>
            </tr>
        </ng-template>
    </p-table>
  `
})
export class StudentTableComponent {
  @Input() studentsList: Student[] = [];
}