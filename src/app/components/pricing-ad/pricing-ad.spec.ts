import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PricingAd } from './pricing-ad';

describe('PricingAd', () => {
  let component: PricingAd;
  let fixture: ComponentFixture<PricingAd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PricingAd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PricingAd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
