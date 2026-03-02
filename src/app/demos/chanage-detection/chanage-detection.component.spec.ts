import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChanageDetectionComponent } from './chanage-detection.component';

describe('ChanageDetectionComponent', () => {
  let component: ChanageDetectionComponent;
  let fixture: ComponentFixture<ChanageDetectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChanageDetectionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChanageDetectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
