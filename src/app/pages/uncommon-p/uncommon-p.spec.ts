import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UncommonP } from './uncommon-p';

describe('UncommonP', () => {
  let component: UncommonP;
  let fixture: ComponentFixture<UncommonP>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UncommonP]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UncommonP);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
