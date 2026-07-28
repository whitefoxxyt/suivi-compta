import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmountComponentAtom } from './amount.component.atom';

describe('AmountComponentAtom', () => {
  let component: AmountComponentAtom;
  let fixture: ComponentFixture<AmountComponentAtom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AmountComponentAtom]
    }).compileComponents();

    fixture = TestBed.createComponent(AmountComponentAtom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
