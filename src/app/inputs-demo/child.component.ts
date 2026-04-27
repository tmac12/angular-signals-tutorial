import { ChangeDetectionStrategy, Component, Input, OnChanges, SimpleChanges, computed, input } from '@angular/core';

@Component({
  selector: 'app-child-old',
  standalone: true,
  template: `
    <div class="card" style="background: #f1f5f9;">
      <h4>Old Way (@Input + ngOnChanges)</h4>
      <p>Base Price: {{ price }}</p>
      <p>With Tax (20%): {{ priceWithTax }}</p>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChildOldComponent implements OnChanges {
  @Input() price = 0;
  
  // Derived state requires a manual property and lifecycle hook updates
  priceWithTax = 0;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['price']) {
      this.priceWithTax = this.price * 1.2;
    }
  }
}

@Component({
  selector: 'app-child-new',
  standalone: true,
  template: `
    <div class="card" style="background: #f1f5f9;">
      <h4>New Way (Signal input() + computed())</h4>
      <p>Base Price: {{ price() }}</p>
      <p>With Tax (20%): {{ priceWithTax() }}</p>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChildNewComponent {
  // Signal input
  price = input(0);

  // Derived state is clean and reactive without lifecycle hooks
  priceWithTax = computed(() => this.price() * 1.2);
}
