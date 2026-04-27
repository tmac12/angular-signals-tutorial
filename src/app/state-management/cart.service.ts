import { Injectable, computed, signal } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';

export interface CartItem {
  id: number;
  name: string;
  price: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  // --- RxJS Approach ---
  private itemsSubject = new BehaviorSubject<CartItem[]>([]);
  items$ = this.itemsSubject.asObservable();
  
  totalItems$ = this.items$.pipe(map(items => items.length));
  totalPrice$ = this.items$.pipe(map(items => items.reduce((acc, item) => acc + item.price, 0)));

  addItemRxjs(item: CartItem) {
    const currentItems = this.itemsSubject.value;
    this.itemsSubject.next([...currentItems, item]);
  }

  // --- Signals Approach ---
  private itemsSignal = signal<CartItem[]>([]);
  // Expose as readonly signal
  items = this.itemsSignal.asReadonly();
  
  totalItems = computed(() => this.itemsSignal().length);
  totalPrice = computed(() => this.itemsSignal().reduce((acc, item) => acc + item.price, 0));

  addItemSignal(item: CartItem) {
    this.itemsSignal.update(items => [...items, item]);
  }
}
