import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BadgeComponentAtom } from './badge.component.atom';

describe('BadgeComponentAtom', () => {
  let component: BadgeComponentAtom;
  let fixture: ComponentFixture<BadgeComponentAtom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BadgeComponentAtom]
    }).compileComponents();

    fixture = TestBed.createComponent(BadgeComponentAtom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
