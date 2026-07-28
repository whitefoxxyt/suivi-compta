import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputComponentAtom } from './input.component.atom';

describe('InputComponentAtom', () => {
  let component: InputComponentAtom;
  let fixture: ComponentFixture<InputComponentAtom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputComponentAtom]
    }).compileComponents();

    fixture = TestBed.createComponent(InputComponentAtom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
