import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatePickerComponentAtom } from './date-picker.component.atom';

describe('DatePickerComponentAtom', () => {
  let component: DatePickerComponentAtom;
  let fixture: ComponentFixture<DatePickerComponentAtom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DatePickerComponentAtom]
    }).compileComponents();

    fixture = TestBed.createComponent(DatePickerComponentAtom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
