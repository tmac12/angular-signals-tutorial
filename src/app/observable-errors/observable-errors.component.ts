import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { Observable, Subject, Subscription, defer, of, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-observable-errors',
  standalone: true,
  imports: [AsyncPipe],
  template: `
    <div>
      <h2>2. Common RxJS Errors</h2>
      <p>Observables are powerful, but they come with common pitfalls. Open your browser console to see the effects.</p>
      
      <div class="card">
        <h3>Error 1: Memory Leaks (Forgotten Unsubscribe)</h3>
        <p>If you subscribe manually in a component and forget to unsubscribe on destroy, the subscription stays alive, causing a memory leak.</p>
        <button class="btn" (click)="causeMemoryLeak()">Subscribe (Check Console)</button>
        @if (leakActive()) {
          <p class="error-text">Subscription active! If you navigate away, it will keep running in the background.</p>
        }
      </div>

      <div class="card">
        <h3>Error 2: Late Subscribers missing values</h3>
        <p>Using a standard <code>Subject</code> instead of a <code>BehaviorSubject</code> or <code>ReplaySubject</code> means late subscribers miss previous emissions.</p>
        <button class="btn" (click)="emitValue()">1. Emit Value</button>
        <button class="btn" (click)="subscribeLate()" style="margin-left: 0.5rem">2. Subscribe Late</button>
        <p>Received Value: {{ lateValue() || 'Waiting...' }}</p>
        <p class="error-text">Notice how clicking "Subscribe Late" after emitting doesn't show the value. Signals (or BehaviorSubjects) solve this.</p>
      </div>

      <div class="card">
        <h3>Error 3: Multiple Executions of Cold Observables</h3>
        <p>Using the <code>async</code> pipe multiple times on a cold observable (like HTTP requests) causes the logic to execute multiple times!</p>
        <p>Executions count: {{ executionCount() }}</p>
        
        <!-- Multiple async pipes on the same unshared observable -->
        <p>Value 1: {{ coldObservable$ | async }}</p>
        <p>Value 2: {{ coldObservable$ | async }}</p>
        <p>Value 3: {{ coldObservable$ | async }}</p>
        
        <p class="error-text">Notice the execution count is 3, even though it's the same observable. Signals evaluate only when needed and cache their values.</p>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ObservableErrorsComponent implements OnDestroy {
  // --- Error 1: Memory Leaks ---
  private leakSubscription?: Subscription;
  leakActive = signal(false);

  causeMemoryLeak() {
    if (this.leakSubscription) return;
    
    this.leakActive.set(true);
    // Bad Practice: No takeUntilDestroyed or manual unsubscribe
    this.leakSubscription = new Observable(subscriber => {
      const intervalId = setInterval(() => {
        console.warn('Memory Leak Active! Component might be destroyed but I am still running.');
      }, 2000);
      return () => clearInterval(intervalId);
    }).subscribe();
  }

  // --- Error 2: Late Subscribers ---
  private standardSubject = new Subject<string>();
  lateValue = signal<string>('');

  emitValue() {
    console.log('Emitting "Hello" to standard subject');
    this.standardSubject.next('Hello at ' + new Date().toLocaleTimeString());
  }

  subscribeLate() {
    this.standardSubject.subscribe(val => {
      this.lateValue.set(val);
    });
  }

  // --- Error 3: Multiple Executions ---
  executionCount = signal(0);
  
  // A cold observable (simulating an HTTP call)
  coldObservable$ = defer(() => {
    this.executionCount.update(c => c + 1);
    console.log('Executing cold observable logic...');
    return of('Data from Server');
  });

  ngOnDestroy() {
    // We intentionally DO NOT unsubscribe `leakSubscription` here to demonstrate the leak
    // if the user navigates away and back.
    console.log('ObservableErrorsComponent destroyed');
  }
}
