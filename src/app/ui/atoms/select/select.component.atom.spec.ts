import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectComponentAtom } from './select.component.atom';

describe('SelectComponentAtom', () => {
  let component: SelectComponentAtom;
  let fixture: ComponentFixture<SelectComponentAtom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectComponentAtom]
    }).compileComponents();

    fixture = TestBed.createComponent(SelectComponentAtom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
