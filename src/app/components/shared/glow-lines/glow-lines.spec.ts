import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GlowLines } from './glow-lines';

describe('GlowLines', () => {
  let component: GlowLines;
  let fixture: ComponentFixture<GlowLines>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GlowLines]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GlowLines);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
