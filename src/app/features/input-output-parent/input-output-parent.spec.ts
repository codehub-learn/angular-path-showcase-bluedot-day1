import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputOutputParent } from './input-output-parent';

describe('InputOutputParent', () => {
  let component: InputOutputParent;
  let fixture: ComponentFixture<InputOutputParent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputOutputParent],
    }).compileComponents();

    fixture = TestBed.createComponent(InputOutputParent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
