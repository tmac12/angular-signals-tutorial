import { ChangeDetectionStrategy, Component, signal, OnDestroy } from '@angular/core';
import { Subject, Subscription, delay, of, switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-rxjs-wins',
  standalone: true,
  template: `
    <div>
      <h2>8. Where RxJS Wins: Async Control Flow</h2>
      <p>Signals are amazing for synchronous reactive state. But for complex asynchronous workflows (like racing HTTP requests, debouncing, or retries), RxJS is still unmatched.</p>
      
      <div class="card">
        <h3>The Problem (Race Conditions)</h3>
        <p>If we rely strictly on Signals or basic Promises for network requests without cancellation, clicking rapidly can lead to race conditions where an older request overwrites a newer one when it resolves late.</p>
        
        <p>Click rapidly:</p>
        <div class="btn-group" style="margin-bottom: 1rem;">
          <button class="btn" (click)="requestUser(1)">Load User 1 (Fast)</button>
          <button class="btn" (click)="requestUser(2)">Load User 2 (Slow)</button>
        </div>
        
        <p>Current Result: <strong>{{ result() }}</strong></p>
        
        <hr>
        <h4>How RxJS solves this: <code>switchMap</code></h4>
        <p>RxJS <code>switchMap</code> automatically cancels the previous inner observable (the network request) when a new one starts. This prevents the "Slow User 2" request from overwriting "User 1" if User 1 was clicked <i>after</i> User 2.</p>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RxjsWinsComponent implements OnDestroy {
  result = signal('None');
  
  // A subject that acts as the action stream
  private requestSubject = new Subject<{ id: number, delayMs: number }>();
  private sub: Subscription;

  constructor() {
    this.sub = this.requestSubject.pipe(
      // The magic of RxJS: switchMap cancels the previous pending observable!
      switchMap(req => this.mockHttpCall(req.id, req.delayMs))
    ).subscribe(res => {
      this.result.set(res);
    });
  }

  requestUser(id: number) {
    this.result.set(`Loading user ${id}...`);
    // User 1 is fast, User 2 is slow
    const delayMs = id === 1 ? 500 : 2000;
    this.requestSubject.next({ id, delayMs });
  }

  // Simulating an HTTP call
  private mockHttpCall(id: number, delayMs: number) {
    return of(`Data for User ${id}`).pipe(
      delay(delayMs),
      tap(() => console.log(`Http call for User ${id} finished!`))
    );
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
