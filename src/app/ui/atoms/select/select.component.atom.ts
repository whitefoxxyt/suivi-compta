import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-select.component',
  standalone: true,
  template: `
    <select
      [value]="value()"
      [disabled]="disabled()"
      class="input-base cursor-pointer"
      (change)="onChange($event)">
      @if (placeholder()) {
        <option value="" disabled selected>{{ placeholder() }}</option>
      }
      @for (option of options(); track option.value) {
        <option [value]="option.value" class="bg-slate-900 text-slate-100">
          {{ option.label }}
        </option>
      }
    </select>
  `
})
export class SelectComponentAtom {
  options = input.required<SelectOption[]>();
  value = input<string | number>('');
  placeholder = input<string>('');
  disabled = input<boolean>(false);
  valueChange = output<string>();

  onChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.valueChange.emit(target.value);
  }
}
