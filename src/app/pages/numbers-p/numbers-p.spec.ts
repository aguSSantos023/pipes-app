import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NumbersP } from './numbers-p';

describe('NumbersP', () => {
  let component: NumbersP;
  let fixture: ComponentFixture<NumbersP>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NumbersP]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NumbersP);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
