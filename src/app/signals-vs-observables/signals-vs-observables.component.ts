import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { BehaviorSubject, combineLatest, map } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-signals-vs-observables',
  standalone: true,
  imports: [AsyncPipe],
  template: `
    <div>
      <h2>1. Signals vs Observables</h2>
      <p>This example demonstrates how much simpler Signals are compared to RxJS Observables for simple state management, such as a counter with a derived double value.</p>
      
      <div class="comparison-grid">
        <div class="card">
          <h3>The RxJS Way (Observables)</h3>
          <p>Requires <code>BehaviorSubject</code>, <code>combineLatest</code>, and <code>async</code> pipe.</p>
          <hr>
          <p>Count: {{ count$ | async }}</p>
          <p>Double: {{ double$ | async }}</p>
          <div class="btn-group">
            <button class="btn" (click)="incrementObs()">Increment</button>
            <button class="btn" (click)="decrementObs()">Decrement</button>
          </div>
        </div>

        <div class="card">
          <h3>The Angular Way (Signals)</h3>
          <p>Requires simple <code>signal()</code> and <code>computed()</code> without pipes.</p>
          <hr>
          <p>Count: {{ count() }}</p>
          <p>Double: {{ double() }}</p>
          <div class="btn-group">
            <button class="btn" (click)="incrementSig()">Increment</button>
            <button class="btn" (click)="decrementSig()">Decrement</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: `
    .comparison-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
      margin-top: 1rem;
    }
    .btn-group {
      display: flex;
      gap: 0.5rem;
      margin-top: 1rem;
    }
    hr {
      border: 0;
      border-top: 1px solid var(--border-color);
      margin: 1rem 0;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SignalsVsObservablesComponent {
  // --- RxJS Observables Approach ---
  private countSubject = new BehaviorSubject<number>(0);
  count$ = this.countSubject.asObservable();
  
  // Requires combineLatest or map, and mental overhead for subscriptions
  double$ = this.count$.pipe(
    map(count => count * 2)
  );

  incrementObs() {
    this.countSubject.next(this.countSubject.value + 1);
  }

  decrementObs() {
    this.countSubject.next(this.countSubject.value - 1);
  }

  // --- Angular Signals Approach ---
  count = signal<number>(0);
  
  // Clean, synchronous, automatically tracks dependencies
  double = computed(() => this.count() * 2);

  incrementSig() {
    this.count.update(c => c + 1);
  }

  decrementSig() {
    this.count.update(c => c - 1);
  }
}
