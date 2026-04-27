import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ChildNewComponent, ChildOldComponent } from './child.component';

@Component({
  selector: 'app-inputs-demo',
  standalone: true,
  imports: [ChildOldComponent, ChildNewComponent],
  template: `
    <div>
      <h2>5. Derived State from Inputs</h2>
      <p>Demonstrates how the new Signal <code>input()</code> simplifies component APIs by removing the need for <code>ngOnChanges</code> or RxJS setter patterns.</p>
      
      <div style="margin-bottom: 1rem;">
        <button class="btn" (click)="increasePrice()">Increase Base Price</button>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
        <app-child-old [price]="basePrice()"></app-child-old>
        <app-child-new [price]="basePrice()"></app-child-new>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class InputsDemoComponent {
  basePrice = signal(100);

  increasePrice() {
    this.basePrice.update(p => p + 50);
  }
}
