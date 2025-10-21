import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomP } from './custom-p';

describe('CustomP', () => {
  let component: CustomP;
  let fixture: ComponentFixture<CustomP>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomP]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomP);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
