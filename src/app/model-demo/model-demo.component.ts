import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CustomInputNewComponent, CustomInputOldComponent } from './custom-input.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-model-demo',
  standalone: true,
  imports: [CustomInputOldComponent, CustomInputNewComponent, FormsModule],
  template: `
    <div>
      <h2>6. Two-way Data Binding</h2>
      <p>Demonstrates the simplified two-way binding using the new <code>model()</code> signal.</p>
      
      <div class="card">
        <h3>Parent State</h3>
        <p>Current Name: <strong>{{ name() }}</strong></p>
      </div>

      <div class="card">
        <app-custom-input-old [(value)]="nameValue"></app-custom-input-old>
        <app-custom-input-new [(value)]="name"></app-custom-input-new>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ModelDemoComponent {
  name = signal('Angular 19');

  // Need a getter/setter to bind the OldComponent to our Signal, 
  // or use a standard property which isn't reactive.
  get nameValue() { return this.name(); }
  set nameValue(val: string) { this.name.set(val); }
}
