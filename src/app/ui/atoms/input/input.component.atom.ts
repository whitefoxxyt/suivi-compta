import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-input.component',
  standalone: true,
  template: `
    <input
      [type]="type()"
      [value]="value()"
      [placeholder]="placeholder()"
      [disabled]="disabled()"
      [class]="
        'input-base ' +
        (hasError() ? 'border-expense-500 focus:border-expense-500 focus:ring-expense-500' : '')
      "
      (input)="onInput($event)" />
  `
})
export class InputComponentAtom {
  type = input<'text' | 'password' | 'email' | 'number'>('text');
  value = input<string>('');
  placeholder = input<string>('');
  disabled = input<boolean>(false);
  hasError = input<boolean>(false);

  valueChange = output<string>();

  onInput(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.valueChange.emit(inputElement.value);
  }
}
