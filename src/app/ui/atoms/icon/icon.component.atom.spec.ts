import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IconComponentAtom } from './icon.component.atom';

describe('IconComponentAtom', () => {
  let component: IconComponentAtom;
  let fixture: ComponentFixture<IconComponentAtom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IconComponentAtom]
    }).compileComponents();

    fixture = TestBed.createComponent(IconComponentAtom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
