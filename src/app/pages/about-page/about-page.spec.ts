import { ComponentFixture, TestBed } from '@angular/core/testing';
import { gsap } from 'gsap/all';

import { AboutPage } from './about-page';

describe('AboutPage', () => {
  let component: AboutPage;
  let fixture: ComponentFixture<AboutPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutPage]
    })
      .compileComponents();

    fixture = TestBed.createComponent(AboutPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the about headline', () => {
    const headline = fixture.nativeElement.querySelector('.about-headline');
    expect(headline.textContent).toContain('CREATIVE FRONT-END');
  });

  it('should initialize gsap timeline animation on view init', async () => {
    const timelineMock = {
      from: jasmine.createSpy('from').and.callFake(() => timelineMock)
    };
    const timelineSpy = spyOn(gsap, 'timeline').and.returnValue(timelineMock as never);

    const localFixture = TestBed.createComponent(AboutPage);
    localFixture.detectChanges();

    expect(timelineSpy).toHaveBeenCalled();
    expect(timelineMock.from).toHaveBeenCalledWith(
      '.about-pretitle',
      jasmine.objectContaining({ autoAlpha: 0, y: 12 })
    );
  });
});
