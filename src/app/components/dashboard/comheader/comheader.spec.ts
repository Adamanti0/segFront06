import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Comheader } from './comheader';

describe('Comheader', () => {
  let component: Comheader;
  let fixture: ComponentFixture<Comheader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Comheader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Comheader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
