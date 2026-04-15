import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';

interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  firstName: string;
  lastName: string;
  userName: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private httpClient = inject(HttpClient);
  private url = 'https://localhost:7055/api/Account/';
  private tokenKey = 'entity_token';

  isLoggedIn = signal<boolean>(!!localStorage.getItem(this.tokenKey));

  login(payload: LoginPayload): Observable<string> {
    return this.httpClient.post(this.url + 'Login', payload, { responseType: 'text' }).pipe(
      tap((token) => {
        localStorage.setItem(this.tokenKey, token);
        this.isLoggedIn.set(true);
      })
    );
  }

  register(payload: RegisterPayload): Observable<string> {
    return this.httpClient.post(this.url + 'Register', payload, { responseType: 'text' });
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.isLoggedIn.set(false);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }
}
