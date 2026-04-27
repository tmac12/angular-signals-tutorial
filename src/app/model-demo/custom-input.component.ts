import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, model } from '@angular/core';

@Component({
  selector: 'app-custom-input-old',
  standalone: true,
  template: `
    <div style="margin-bottom: 1rem;">
      <label>Old Input: </label>
      <input type="text" [value]="value" (input)="onInput($event)" style="padding: 0.25rem;">
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CustomInputOldComponent {
  @Input() value = '';
  @Output() valueChange = new EventEmitter<string>();

  onInput(event: Event) {
    const val = (event.target as HTMLInputElement).value;
    this.valueChange.emit(val);
  }
}

@Component({
  selector: 'app-custom-input-new',
  standalone: true,
  template: `
    <div>
      <label>New Input: </label>
      <input type="text" [value]="value()" (input)="value.set($any($event.target).value)" style="padding: 0.25rem;">
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CustomInputNewComponent {
  // model() creates a writable signal that automatically sets up the value/valueChange pattern
  value = model('');
}
