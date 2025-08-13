import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MagicCursor } from './magic-cursor';

describe('MagicCursor', () => {
  let component: MagicCursor;
  let fixture: ComponentFixture<MagicCursor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MagicCursor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MagicCursor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
