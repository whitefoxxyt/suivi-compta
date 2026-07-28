import { Component, input } from '@angular/core';

export type BadgeVariant = 'neutral' | 'income' | 'expense' | 'brand';

@Component({
  selector: 'app-badge',
  standalone: true,
  template: `
    <span [class]="badgeClasses">
      @if (colorHex()) {
        <span class="h-2 w-2 rounded-full" [style.backgroundColor]="colorHex()"></span>
      }
      <ng-content />
    </span>
  `
})
export class BadgeComponent {
  variant = input<BadgeVariant>('neutral');
  colorHex = input<string | undefined>(undefined); // Pour couleur dynamique de catégorie

  get badgeClasses(): string {
    const base = 'badge-base';
    const variants: Record<BadgeVariant, string> = {
      neutral: 'bg-slate-800 text-slate-300 border border-slate-700',
      income: 'bg-income-500/10 text-income-500 border border-income-500/20',
      expense: 'bg-expense-500/10 text-expense-500 border border-expense-500/20',
      brand: 'bg-brand-500/10 text-brand-500 border border-brand-500/20'
    };

    return `${base} ${variants[this.variant()]}`;
  }
}
