import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProExperience } from './pro-experience';

describe('ProExperience', () => {
  let component: ProExperience;
  let fixture: ComponentFixture<ProExperience>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProExperience]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProExperience);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
