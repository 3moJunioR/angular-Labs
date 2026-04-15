import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IStudent } from '../Models/istudent';
import { IAddStudent } from '../Models/istudent-add';
import { IUpdateStudent } from '../Models/istudent-update';

@Injectable({
  providedIn: 'root',
})
export class StudentService {

  private httpClient = inject(HttpClient);
  private url = 'https://localhost:7055/api/Student/';

  GetAllStudents(): Observable<IStudent[]> {
    return this.httpClient.get<IStudent[]>(this.url + 'GetAllStudents');
  }

  GetStudentById(id: number): Observable<IStudent> {
    return this.httpClient.get<IStudent>(this.url + `GetStudentById/${id}`);
  }

  AddStudent(payload: IAddStudent): Observable<IStudent> {
    return this.httpClient.post<IStudent>(this.url + 'AddStudent', payload);
  }

  UpdateStudent(id: number, payload: IUpdateStudent): Observable<IStudent> {
    return this.httpClient.put<IStudent>(this.url + `UpdateStudent/${id}`, payload);
  }

  DeleteStudent(id: number): Observable<string> {
    return this.httpClient.delete(this.url + `DeleteStudent/${id}`, { responseType: 'text' });
  }
}
