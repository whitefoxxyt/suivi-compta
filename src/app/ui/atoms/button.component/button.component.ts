import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-button.component',
  standalone: true,
  template: `
    <button
      [type]="type()"
      [disabled]="disabled() || loading()"
      [class]="buttonClasses"
      (click)="onClick.emit($event)">
      @if (loading()) {
        <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
        </svg>
      }
      <ng-content />
    </button>
  `})
export class ButtonComponent {

  // * Input properties

  variant = input<ButtonVariant>('primary');
  size = input<ButtonSize>('md');
  disabled = input<boolean>(false);
  loading = input<boolean>(false);
  type = input<'button' | 'submit' | 'reset'>('button');
  onClick = output<MouseEvent>();

  // * getters

  get buttonClasses(): string {
    const base = 'btn-base cursor-pointer';

    const sizes : Record<ButtonSize, string> = {
     sm: 'px-3 py-1.5 text-xs',
      md: 'px-4 py-2 text-sm',
      lg: 'px-6 py-3 text-base'
    }; 

    const variants: Record<ButtonVariant, string> = {
      primary: 'bg-brand-500 text-white hover:bg-brand-600 focus:ring-brand-500',
      secondary: 'bg-accent-500 text-white hover:bg-accent-600 focus:ring-accent-500',
      outline: 'border border-slate-700 text-slate-200 hover:bg-slate-800 focus:ring-brand-500',
      danger: 'bg-expense-500 text-white hover:bg-expense-600 focus:ring-expense-500',
      income: 'bg-income-500 text-white hover:bg-income-600 focus:ring-income-500'
    };

    return `${base} ${sizes[this.size()]} ${variants[this.variant()]}`;
}}
