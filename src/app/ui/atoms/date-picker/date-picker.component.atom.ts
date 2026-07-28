import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-date-picker',
  standalone: true,
  template: `
    <input
      type="date"
      [value]="value()"
      [disabled]="disabled()"
      class="input-base cursor-pointer"
      (change)="onChange($event)" />
  `
})
export class DatePickerComponent {
  value = input<string>(''); // Format YYYY-MM-DD
  disabled = input<boolean>(false);

  valueChange = output<string>();

  onChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.valueChange.emit(target.value);
  }
}
