import { Component, computed, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

export type TransactionType = 'income' | 'expense' | 'neutral';

@Component({
  selector: 'app-amount',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <span [class]="colorClasses">
      {{ formattedSign }}{{ value() | currency: 'EUR' : 'symbol' : '1.2-2' : 'fr-FR' }}
    </span>
  `
})
export class AmountComponent {
  value = input.required<number>();
  type = input<TransactionType>('expense');
  showSign = input<boolean>(true);

  get formattedSign(): string {
    if (!this.showSign()) return '';
    if (this.type() === 'income') return '+ ';
    if (this.type() === 'expense') return '- ';
    return '';
  }

  get colorClasses(): string {
    const base = 'font-bold tracking-tight';
    const styles = {
      income: 'text-income-500',
      expense: 'text-expense-500',
      neutral: 'text-slate-100'
    };
    return `${base} ${styles[this.type()]}`;
  }
}
