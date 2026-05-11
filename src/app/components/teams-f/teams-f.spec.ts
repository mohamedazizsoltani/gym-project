import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamsF } from './teams-f';

describe('TeamsF', () => {
  let component: TeamsF;
  let fixture: ComponentFixture<TeamsF>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamsF]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeamsF);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
