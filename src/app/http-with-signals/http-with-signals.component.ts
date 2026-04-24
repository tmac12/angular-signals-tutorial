import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { UserService } from './user.service';
import { debounceTime, distinctUntilChanged, switchMap, catchError, of } from 'rxjs';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-http-with-signals',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div>
      <h2>3. Mixing HttpClient with Signals</h2>
      <p>Angular's <code>HttpClient</code> returns Observables. The best pattern is to convert these to Signals using <code>toSignal()</code> for rendering, and use RxJS strictly for asynchronous streams (like debouncing a search).</p>

      <div class="card">
        <h3>Pattern 1: Simple Data Fetching</h3>
        <p>Use <code>toSignal()</code> to convert an HTTP GET request directly into a Signal. This automatically subscribes and unsubscribes.</p>
        
        @if (users() === undefined) {
          <p>Loading users...</p>
        } @else {
          <ul>
            @for (user of users(); track user.id) {
              <li>{{ user.name }} ({{ user.email }})</li>
            }
          </ul>
        }
      </div>

      <div class="card">
        <h3>Pattern 2: Reactive Fetching (Search)</h3>
        <p>When you have a Signal driving an HTTP request, convert the Signal to an Observable with <code>toObservable()</code>, use RxJS operators (like <code>switchMap</code>), and convert the result back to a Signal with <code>toSignal()</code>.</p>
        
        <input 
          type="text" 
          [ngModel]="searchQuery()" 
          (ngModelChange)="searchQuery.set($event)"
          placeholder="Search users..."
          style="padding: 0.5rem; width: 100%; max-width: 300px; margin-bottom: 1rem;"
        >

        @if (searchResults() === undefined && searchQuery() !== '') {
          <p>Searching...</p>
        } @else if (searchResults()?.length === 0) {
          <p>No results found.</p>
        } @else {
          <ul>
            @for (user of searchResults(); track user.id) {
              <li>{{ user.name }}</li>
            }
          </ul>
        }
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HttpWithSignalsComponent {
  private userService = inject(UserService);

  // --- Pattern 1: Simple Data Fetching ---
  // toSignal handles subscription and exposes the value as a signal. 
  // It returns undefined initially until the HTTP call completes.
  users = toSignal(this.userService.getUsers());

  // --- Pattern 2: Reactive Fetching ---
  searchQuery = signal('');
  
  // Convert signal to observable, apply RxJS operators, convert back to signal
  private searchResults$ = toObservable(this.searchQuery).pipe(
    debounceTime(300),
    distinctUntilChanged(),
    switchMap(query => {
      if (!query.trim()) return of([]);
      return this.userService.searchUsers(query).pipe(
        catchError(() => of([]))
      );
    })
  );

  searchResults = toSignal(this.searchResults$);
}
