import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Comspinner } from './comspinner';

describe('Comspinner', () => {
  let component: Comspinner;
  let fixture: ComponentFixture<Comspinner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Comspinner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Comspinner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
