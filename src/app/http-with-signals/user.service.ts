import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, delay } from 'rxjs';

export interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private http = inject(HttpClient);

  // We use a mock public API to demonstrate HTTP calls
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>('https://jsonplaceholder.typicode.com/users').pipe(
      delay(500) // Artificial delay to show loading states
    );
  }

  searchUsers(query: string): Observable<User[]> {
    return this.http.get<User[]>(`https://jsonplaceholder.typicode.com/users?q=${query}`).pipe(
      delay(500)
    );
  }
}
