import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpectSection } from './expect-section';

describe('ExpectSection', () => {
  let component: ExpectSection;
  let fixture: ComponentFixture<ExpectSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpectSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExpectSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
