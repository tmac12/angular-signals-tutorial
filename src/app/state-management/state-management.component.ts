import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CartService } from './cart.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-state-management',
  standalone: true,
  imports: [AsyncPipe],
  template: `
    <div>
      <h2>7. State Management (Service)</h2>
      <p>Compare consuming state from a service using RxJS Observables vs Angular Signals.</p>
      
      <div style="margin-bottom: 1rem;">
        <button class="btn" (click)="addToRxjsCart()">Add Item (RxJS)</button>
        <button class="btn" (click)="addToSignalCart()" style="margin-left: 0.5rem">Add Item (Signal)</button>
      </div>

      <div class="comparison-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
        <div class="card">
          <h3>RxJS Cart</h3>
          <p>Items: {{ (cartService.items$ | async)?.length }}</p>
          <p>Total: {{ cartService.totalPrice$ | async }}</p>
          <ul>
            @for (item of cartService.items$ | async; track item.id) {
              <li>{{ item.name }} - \${{ item.price }}</li>
            }
          </ul>
        </div>

        <div class="card">
          <h3>Signal Cart</h3>
          <p>Items: {{ cartService.totalItems() }}</p>
          <p>Total: {{ cartService.totalPrice() }}</p>
          <ul>
            @for (item of cartService.items(); track item.id) {
              <li>{{ item.name }} - \${{ item.price }}</li>
            }
          </ul>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StateManagementComponent {
  cartService = inject(CartService);
  private nextId = 1;

  addToRxjsCart() {
    this.cartService.addItemRxjs({ id: this.nextId++, name: 'Book', price: 15 });
  }

  addToSignalCart() {
    this.cartService.addItemSignal({ id: this.nextId++, name: 'Pen', price: 5 });
  }
}
