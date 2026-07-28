import { Component, input } from '@angular/core';

@Component({
  selector: 'app-icon',
  standalone: true,
  template: `
    <span
      [class]="'inline-flex items-center justify-center ' + sizeClasses()"
      [style.color]="color()">
      <ng-content />
    </span>
  `
})
export class IconComponent {
  size = input<'sm' | 'md' | 'lg'>('md');
  color = input<string | undefined>(undefined);

  get sizeClasses(): string {
    const sizes = {
      sm: 'w-4 h-4 text-xs',
      md: 'w-5 h-5 text-sm',
      lg: 'w-6 h-6 text-base'
    };
    return sizes[this.size()];
  }
}
