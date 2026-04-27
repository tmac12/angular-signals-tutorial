import { ChangeDetectionStrategy, Component, effect, OnDestroy, signal } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';

@Component({
  selector: 'app-side-effects',
  standalone: true,
  template: `
    <div>
      <h2>4. Side Effects (effect vs subscribe)</h2>
      <p>Demonstrates how to run side effects like logging or syncing to <code>localStorage</code>.</p>

      <div class="card">
        <h3>The Old Way: RxJS <code>subscribe()</code></h3>
        <p>Requires manually managing a subscription and unsubscribing to avoid memory leaks.</p>
        <button class="btn" (click)="updateRxjsValue()">Update RxJS Value</button>
        <p>Value: {{ rxjsValue$.value }}</p>
      </div>

      <div class="card">
        <h3>The New Way: Signal <code>effect()</code></h3>
        <p>Automatically tracks dependencies and cleans itself up on component destroy.</p>
        <button class="btn" (click)="updateSignalValue()">Update Signal Value</button>
        <p>Value: {{ signalValue() }}</p>
      </div>
      
      <p class="error-text">Open the browser console to see the effects running.</p>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SideEffectsComponent implements OnDestroy {
  // --- RxJS Approach ---
  rxjsValue$ = new BehaviorSubject<number>(0);
  private sub: Subscription;

  constructor() {
    this.sub = this.rxjsValue$.subscribe(val => {
      console.log(`[RxJS Subscribe] Value changed to: ${val}`);
      // Imagine saving to localStorage here
    });

    // --- Signal Approach ---
    // effect() must be called in injection context (e.g., constructor)
    effect(() => {
      console.log(`[Signal Effect] Value changed to: ${this.signalValue()}`);
      // Imagine saving to localStorage here
    });
  }

  updateRxjsValue() {
    this.rxjsValue$.next(this.rxjsValue$.value + 1);
  }

  // --- Signal Approach ---
  signalValue = signal(0);

  updateSignalValue() {
    this.signalValue.update(v => v + 1);
  }

  ngOnDestroy() {
    // Required for RxJS
    this.sub.unsubscribe();
    // effect() cleans up automatically!
  }
}
