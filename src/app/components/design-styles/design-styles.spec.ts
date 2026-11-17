import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DesignStyles } from './design-styles';

describe('DesignStyles', () => {
  let component: DesignStyles;
  let fixture: ComponentFixture<DesignStyles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DesignStyles]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DesignStyles);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
